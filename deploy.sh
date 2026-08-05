#!/usr/bin/env bash
#
# Deploy flow: build locally -> commit artifacts -> push to GitHub ->
# server pulls -> server installs deps -> supervisor restarts.
#
# The server never compiles: `strapi build` gets OOM-killed there (exit 137),
# so strapi/dist and landingpage/.next are committed to the repo and the
# server only runs `yarn install` + `yarn start`.
#
# Usage:
#   ./deploy.sh                          # strapi (default) — build, commit, push, deploy
#   ./deploy.sh frontend                 # landingpage only (not deployed yet)
#   ./deploy.sh all                      # both
#   MSG="fix contact form" ./deploy.sh   # custom commit message
#   SKIP_BUILD=1 ./deploy.sh             # reuse existing local build output
#   NO_PUSH=1 ./deploy.sh                # build + commit, stop before push
#   REMOTE_ONLY=1 ./deploy.sh            # skip local side, just pull+restart server
#
set -euo pipefail

# ssh alias from ~/.ssh/config — carries the user and IdentityFile.
REMOTE_HOST="${REMOTE_HOST:-glinteco-server}"
REMOTE_DIR="${REMOTE_DIR:-/home/ubuntu/aus-holistic-vn}"

# Bare program names, no "group:" prefix — the server's supervisor config
# declares the programs individually. Add a [group:] there and these become
# "aus-holistic:api-aus-holistic".
API_PROGRAM="${API_PROGRAM:-api-aus-holistic}"
FRONTEND_PROGRAM="${FRONTEND_PROGRAM:-frontend-aus-holistic}"

# Absolute path to the server's nvm node/yarn. Required: ~/.bashrc returns early
# for non-interactive shells before nvm loads, so `ssh host 'yarn ...'` would
# otherwise fall back to system node v12 (too old for Strapi 5) with no yarn.
REMOTE_NODE_BIN="${REMOTE_NODE_BIN:-/home/ubuntu/.nvm/versions/node/v22.22.0/bin}"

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
  [ -d .next/server ] || die "landingpage/.next/server missing — next build produced no output"
}

commit_and_push() {
  cd "$LOCAL_DIR"
  log "Committing build output on branch '$BRANCH'"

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

remote_deploy() {
  local app="$1" program="$2"
  log "Server: pull + install + restart ($app)"

  # reset --hard, not pull: committed build output conflicts on merge and there
  # is nothing on the server worth preserving in tracked files. Untracked files
  # (.env, public/uploads/) are NOT touched — no `git clean` here.
  ssh "$REMOTE_HOST" "
    set -e
    export PATH=$REMOTE_NODE_BIN:\$PATH
    cd $REMOTE_DIR
    git fetch --prune origin
    git checkout $BRANCH
    git reset --hard origin/$BRANCH
    cd $REMOTE_DIR/$app
    yarn install --frozen-lockfile
  "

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
    remote_deploy strapi "$API_PROGRAM"
    ;;
  frontend|landingpage)
    if [ -z "${REMOTE_ONLY:-}" ]; then
      [ -n "${SKIP_BUILD:-}" ] || build_frontend
      commit_and_push
    fi
    remote_deploy landingpage "$FRONTEND_PROGRAM"
    ;;
  all)
    if [ -z "${REMOTE_ONLY:-}" ]; then
      if [ -z "${SKIP_BUILD:-}" ]; then
        build_api
        build_frontend
      fi
      commit_and_push
    fi
    remote_deploy strapi "$API_PROGRAM"
    remote_deploy landingpage "$FRONTEND_PROGRAM"
    ;;
  *)
    die "unknown target '$TARGET' (expected: api | frontend | all)"
    ;;
esac

status
log "Done. Logs: ssh $REMOTE_HOST 'tail -f $REMOTE_DIR/logs/*_stderr.log'"
