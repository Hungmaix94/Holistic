#!/usr/bin/env bash
#
# Deploy flow: build locally -> commit + push SOURCE -> server pulls ->
# rsync build output over ssh -> server installs deps -> supervisor restarts.
#
# The server never compiles: `strapi build` gets OOM-killed there (exit 137)
# and the box has no RAM for `next build` either. Build output is NOT in git —
# strapi/dist and landingpage/.next are gitignored so commits and PRs stay
# source-only — so this script ships the artifacts by rsync instead, and the
# server only runs `yarn install` + `yarn start`.
#
# Usage:
#   ./deploy.sh                          # strapi (default) — build, push, sync, restart
#   ./deploy.sh frontend                 # landingpage only
#   ./deploy.sh all                      # both
#   MSG="fix contact form" ./deploy.sh   # custom commit message
#   SKIP_BUILD=1 ./deploy.sh             # reuse existing local build output
#   NO_PUSH=1 ./deploy.sh                # commit source, stop before push (no sync)
#   REMOTE_ONLY=1 ./deploy.sh            # skip local side: pull + restart only, NO artifact
#                                        #   sync (server keeps the build output it has)
#
set -euo pipefail

# ssh alias from ~/.ssh/config — carries the user and IdentityFile.
REMOTE_HOST="${REMOTE_HOST:-gli-toptal-apps}"
REMOTE_DIR="${REMOTE_DIR:-/home/ubuntu/aus-holistic-vn}"

# Bare program names, no "group:" prefix — the server's supervisor config
# declares the programs individually. Add a [group:] there and these become
# "aus-holistic:api-aus-holistic".
API_PROGRAM="${API_PROGRAM:-api-aus-holistic}"
FRONTEND_PROGRAM="${FRONTEND_PROGRAM:-frontend-aus-holistic}"

# gli-toptal-apps has no nvm: node v22.21.0 and the corepack yarn shim are the
# system ones in /usr/bin. The packageManager pin in each app's package.json is
# what selects yarn 1.22.22 through that shim.
REMOTE_NODE_BIN="${REMOTE_NODE_BIN:-/usr/bin}"

LOCAL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET="${1:-api}"
BRANCH="$(git -C "$LOCAL_DIR" rev-parse --abbrev-ref HEAD)"

log()  { printf '\n\033[1;34m==> %s\033[0m\n' "$*"; }
warn() { printf '\033[1;33m!! %s\033[0m\n' "$*"; }
die()  { printf '\033[1;31mERROR: %s\033[0m\n' "$*" >&2; exit 1; }

build_api() {
  log "Building strapi (local)"
  cd "$LOCAL_DIR/strapi"
  yarn install --frozen-lockfile
  NODE_ENV=production yarn build
  # dist/build is the admin panel bundle — the exact thing the server OOMs on.
  [ -d dist/build ] || die "strapi/dist/build missing — admin panel did not build"
}

build_frontend() {
  log "Building landingpage (local)"
  cd "$LOCAL_DIR/landingpage"
  yarn install --frozen-lockfile
  NODE_ENV=production yarn build
  # BUILD_ID, not .next/server: `next dev` also fills .next/server, so a dev
  # tree would pass a directory check while containing no production build.
  [ -f .next/BUILD_ID ] || die "landingpage/.next/BUILD_ID missing — next build produced no output"
}

commit_and_push() {
  cd "$LOCAL_DIR"
  log "Committing source changes on branch '$BRANCH'"

  # Build output is gitignored, so this only ever picks up source edits.
  git add -A

  if git diff --cached --quiet; then
    warn "nothing to commit — tree already matches HEAD"
  else
    git status --short | head -20
    git commit -m "${MSG:-chore: deploy build $(date '+%Y-%m-%d %H:%M')}"
  fi

  if [ -n "${NO_PUSH:-}" ]; then
    warn "NO_PUSH set — stopping before push"
    exit 0
  fi

  log "Pushing to origin/$BRANCH"
  git push origin "$BRANCH"
}

remote_pull() {
  local app="$1"
  log "Server: pull + install ($app)"

  # reset --hard, not pull: there is nothing on the server worth preserving in
  # tracked files. Untracked files (.env, public/uploads/, and now the rsynced
  # dist/ and .next/) are NOT touched — no `git clean` here, on purpose.
  ssh "$REMOTE_HOST" "
    set -e
    export PATH=$REMOTE_NODE_BIN:\$PATH
    # corepack must fetch yarn 1.22.22 (the packageManager pin) on first run;
    # without this it stops at an interactive download prompt over ssh.
    export COREPACK_ENABLE_DOWNLOAD_PROMPT=0
    cd $REMOTE_DIR
    git fetch --prune origin
    git checkout $BRANCH
    git reset --hard origin/$BRANCH
    cd $REMOTE_DIR/$app
    yarn install --frozen-lockfile
  "
}

# Artifacts travel by rsync, not git — see the header. Runs AFTER remote_pull:
# the pull is what would clobber them if the order were reversed.
sync_api() {
  log "Server: sync strapi/dist"
  # dist/build is the admin panel bundle. Guard before --delete: rsyncing an
  # empty source dir would wipe the server's working build.
  [ -d "$LOCAL_DIR/strapi/dist/build" ] || die "strapi/dist/build missing — build first (drop SKIP_BUILD)"

  rsync -az --delete \
    "$LOCAL_DIR/strapi/dist/" "$REMOTE_HOST:$REMOTE_DIR/strapi/dist/"
}

sync_frontend() {
  log "Server: sync landingpage/.next"
  # BUILD_ID only exists after `next build`. Without this guard a dev-only
  # .next (which still has server/ and static/) would rsync --delete straight
  # over the server's working production build.
  [ -f "$LOCAL_DIR/landingpage/.next/BUILD_ID" ] || die "landingpage/.next/BUILD_ID missing — build first (drop SKIP_BUILD)"

  # Excluded paths are dev/runtime junk, not build output: /cache is Next's
  # runtime ISR + image cache (server-side, must survive the deploy — an
  # exclude is also protected from --delete), /dev is ~440MB of `next dev`
  # leftovers, trace files are local profiling.
  rsync -az --delete \
    --exclude='/cache/' \
    --exclude='/dev/' \
    --exclude='/diagnostics/' \
    --exclude='/trace' \
    --exclude='/trace-build' \
    "$LOCAL_DIR/landingpage/.next/" "$REMOTE_HOST:$REMOTE_DIR/landingpage/.next/"
}

restart() {
  local program="$1"
  log "Server: restart $program"
  ssh "$REMOTE_HOST" "sudo supervisorctl restart $program"
}

status() {
  log "Server status"
  ssh "$REMOTE_HOST" "sudo supervisorctl status" | grep -i holistic || true
}

case "$TARGET" in
  api|strapi)
    if [ -z "${REMOTE_ONLY:-}" ]; then
      [ -n "${SKIP_BUILD:-}" ] || build_api
      commit_and_push
    fi
    remote_pull strapi
    [ -n "${REMOTE_ONLY:-}" ] || sync_api
    restart "$API_PROGRAM"
    ;;
  frontend|landingpage)
    if [ -z "${REMOTE_ONLY:-}" ]; then
      [ -n "${SKIP_BUILD:-}" ] || build_frontend
      commit_and_push
    fi
    remote_pull landingpage
    [ -n "${REMOTE_ONLY:-}" ] || sync_frontend
    restart "$FRONTEND_PROGRAM"
    ;;
  all)
    if [ -z "${REMOTE_ONLY:-}" ]; then
      if [ -z "${SKIP_BUILD:-}" ]; then
        build_api
        build_frontend
      fi
      commit_and_push
    fi
    remote_pull strapi
    [ -n "${REMOTE_ONLY:-}" ] || sync_api
    restart "$API_PROGRAM"
    remote_pull landingpage
    [ -n "${REMOTE_ONLY:-}" ] || sync_frontend
    restart "$FRONTEND_PROGRAM"
    ;;
  *)
    die "unknown target '$TARGET' (expected: api | frontend | all)"
    ;;
esac

status
log "Done. Logs: ssh $REMOTE_HOST 'tail -f $REMOTE_DIR/logs/*_stderr.log'"
