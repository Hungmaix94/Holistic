# Aus Holistic VN

Monorepo with two apps:

| Folder          | Stack             | Local port | Server port | Domain                       |
| --------------- | ----------------- | ---------- | ----------- | ---------------------------- |
| `strapi/`       | Strapi 5 (CMS/API)| 1337       | 1337        | api.holisticvn.com.au        |
| `landingpage/`  | Next.js 16        | 3000       | 3002        | staging.holisticvn.com.au    |

Server: `glinteco-server` (ssh alias), deploy root `/home/ubuntu/aus-holistic-vn`, processes under supervisor, nginx in front. Full nginx/supervisor config: [docs/config.md](docs/config.md).

---

## 1. Setup and run local

### Prerequisites

- Node.js 20–26 (server runs v22.22.0)
- **yarn** — the whole project uses yarn; `yarn.lock` files are committed and deploys run `--frozen-lockfile`. Do not mix in npm.

### Root (husky)

```bash
git clone git@github.com-glinteco:glinteco-com/aus-holistic-vn.git
cd aus-holistic-vn
yarn install          # root only — installs husky + lint-staged
```

Root install is required or the pre-commit hook never gets wired up.

### Strapi (API)

```bash
cd strapi
yarn install
cp .env.example .env  # fill in DB creds, secrets, Zoho SMTP
yarn dev
```

Admin panel: <http://localhost:1337/admin>

Notes on `.env`:
- Supabase/managed Postgres → `DATABASE_SSL=true`.
- `APP_KEYS`, `*_SALT`, `*_SECRET`, `ENCRYPTION_KEY` must be non-empty or Strapi refuses to boot.

### Landing page (Next.js)

```bash
cd landingpage
yarn install
cp .env.example .env.local    # dev
yarn dev
```

Site: <http://localhost:3000>

Env files (all gitignored):
- `.env.local` — dev. `NEXT_PUBLIC_API_URL=http://localhost:1337`
- `.env.production` — **required before any deploy build**. `NEXT_PUBLIC_API_URL=https://api.holisticvn.com.au`. `NEXT_PUBLIC_*` values are baked into the bundle at build time, so a missing or wrong `.env.production` ships a frontend pointed at localhost.

---

## 2. How to commit

Husky runs `lint-staged` on `git commit`. `lint-staged` picks the nearest config, so staged files in `landingpage/` get `eslint --fix` + `prettier --write`, staged files in `strapi/` get `prettier --write`. Failures block the commit.

```bash
git add <files>
git commit -m "feat: add contact form"
git push origin main
```

Rules:
- Branch from `main`, PR into `main`. Direct pushes to `main` happen only via `deploy.sh` build commits.
- Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`.
- Never commit `.env` files. They are gitignored on both apps and live only on the server.
- **Build output IS committed on purpose** — `strapi/dist/` and `landingpage/.next/` are tracked (see the comments in each `.gitignore`). Do not "clean up" the repo by ignoring them; the server cannot build (see below). `deploy.sh` creates those commits for you — you don't stage build output by hand.
- `--no-verify` only when lint-staged itself is broken, not to skip lint errors.

---

## 3. Deployment

`./deploy.sh` does everything: **build locally → commit artifacts → push → server pulls → `yarn install` → supervisor restart.**

The server never compiles. `strapi build` gets OOM-killed there (exit 137, 1.9G box), so the admin bundle and the Next output are built on your machine, committed, and the server only runs `yarn start`.

```bash
./deploy.sh              # strapi (default)
./deploy.sh frontend     # landingpage only
./deploy.sh all          # both
```

Env overrides:

```bash
MSG="fix contact form" ./deploy.sh   # custom commit message
SKIP_BUILD=1 ./deploy.sh             # reuse existing local build output
NO_PUSH=1 ./deploy.sh                # build + commit, stop before push
REMOTE_ONLY=1 ./deploy.sh            # skip local side, just pull + restart server
```

### Before deploying

1. `landingpage/.env.production` exists and points at the production API (frontend deploys only).
2. `ssh glinteco-server` works — the alias in `~/.ssh/config` carries the user and key.
3. Working tree is what you want shipped: `deploy.sh` runs `git add -A`, so **every** modified file goes into the deploy commit.
4. On the server the script runs `git reset --hard origin/$BRANCH`. Tracked files there are discarded; untracked ones (`.env`, `strapi/public/uploads/`) are left alone — no `git clean`.

### Verify / troubleshoot

```bash
ssh glinteco-server 'sudo supervisorctl status' | grep holistic
ssh glinteco-server 'tail -f /home/ubuntu/aus-holistic-vn/logs/*_stderr.log'
ssh glinteco-server 'sudo supervisorctl restart api-aus-holistic'
ssh glinteco-server 'sudo supervisorctl restart frontend-aus-holistic'
```

Supervisor programs: `api-aus-holistic`, `frontend-aus-holistic` (bare names, no group prefix — adding a `[group:]` stanza renames them and breaks `deploy.sh`).

Known failure modes:
- `exec: yarn: not found` / `Exited too quickly` → PATH lost nvm. Supervisor and `deploy.sh` both use the absolute `/home/ubuntu/.nvm/versions/node/v22.22.0/bin`; a node upgrade on the server means updating that path in both places.
- Exit 137 on the server → someone ran a build there. Build locally.
- `strapi/dist/build missing` → local `yarn build` produced no admin panel; the script aborts before committing.
- 413 on admin uploads → nginx `client_max_body_size` (already 50M in the api vhost).
