# Aus Holistic VN

Monorepo with two apps:

| Folder          | Stack             | Local port | Server port | Domain                       |
| --------------- | ----------------- | ---------- | ----------- | ---------------------------- |
| `strapi/`       | Strapi 5 (CMS/API)| 1337       | 1337        | api.holisticvn.com.au        |
| `landingpage/`  | Next.js 16        | 3000       | 3002        | staging.holisticvn.com.au    |

Server: `gli-toptal-apps` (ssh alias), deploy root `/home/ubuntu/aus-holistic-vn`, processes under supervisor, nginx in front. Full nginx/supervisor config: [docs/server-configuration.md](docs/server-configuration.md).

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
- **Build output is not in git.** `strapi/dist/` and `landingpage/.next/` are gitignored, so commits and PRs stay source-only. The server still cannot build — `deploy.sh` rsyncs those folders over ssh at deploy time (see below). Do not force them back into the index with `git add -f`.
- `--no-verify` only when lint-staged itself is broken, not to skip lint errors.

---

## 3. Deployment

`./deploy.sh` does everything: **build locally → push source → server pulls + `yarn install` → rsync build output over ssh → supervisor restart.**

The server never compiles. `strapi build` gets OOM-killed there (exit 137, 1.9G box) and there is no RAM for `next build` either, so the admin bundle and the Next output are built on your machine. They are **not** committed — `deploy.sh` rsyncs them:

| Local                 | → Server                                    | Notes                                                        |
| --------------------- | ------------------------------------------- | ------------------------------------------------------------ |
| `strapi/dist/`        | `/home/ubuntu/aus-holistic-vn/strapi/dist/`  | `--delete`; aborts if `dist/build` (admin panel) is missing   |
| `landingpage/.next/`  | `/home/ubuntu/aus-holistic-vn/landingpage/.next/` | `--delete`, excludes `cache/`, `dev/`, `trace*`; aborts if `BUILD_ID` is missing |

The sync runs **after** the server's `git reset --hard`, never before — the reset is what would clobber the artifacts. Excluded paths are also protected from `--delete`, so the server's runtime `.next/cache` (ISR + image cache) survives a deploy.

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
2. `ssh gli-toptal-apps` works — the alias in `~/.ssh/config` carries the user and key. `rsync` must exist on both ends (server has it at `/usr/bin/rsync`).
3. Working tree is what you want shipped: `deploy.sh` runs `git add -A`. Build output is ignored, but every other modified file goes into the deploy commit.
4. Do **not** pair `SKIP_BUILD=1` with a `.next` left over from `next dev` — that tree has no `BUILD_ID` and the script aborts rather than rsync a dev build over production.
5. On the server the script runs `git reset --hard origin/$BRANCH`. Tracked files there are discarded; untracked ones (`.env`, `strapi/public/uploads/`, and the rsynced `dist/` + `.next/`) are left alone — no `git clean`.

### Verify / troubleshoot

```bash
ssh gli-toptal-apps 'sudo supervisorctl status' | grep holistic
ssh gli-toptal-apps 'tail -f /home/ubuntu/aus-holistic-vn/logs/*_stderr.log'
ssh gli-toptal-apps 'sudo supervisorctl restart api-aus-holistic'
ssh gli-toptal-apps 'sudo supervisorctl restart frontend-aus-holistic'
```

Supervisor programs: `api-aus-holistic`, `frontend-aus-holistic` (bare names, no group prefix — adding a `[group:]` stanza renames them and breaks `deploy.sh`).

Known failure modes:
- `exec: yarn: not found` / `Exited too quickly` → PATH lost nvm. Supervisor and `deploy.sh` both use the absolute `/home/ubuntu/.nvm/versions/node/v22.22.0/bin`; a node upgrade on the server means updating that path in both places.
- Exit 137 on the server → someone ran a build there. Build locally.
- `strapi/dist/build missing` / `landingpage/.next/BUILD_ID missing` → the local build produced nothing usable; the script aborts before the `rsync --delete` can touch the server.
- Frontend serving a stale page after a deploy → the artifact sync was skipped (`REMOTE_ONLY=1` does source pull + restart only, no rsync).
- 413 on admin uploads → nginx `client_max_body_size` (already 50M in the api vhost).
