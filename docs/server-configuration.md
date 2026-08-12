Server configuration for aus-holistic-vn.

Target host: **gli-toptal-apps** (178.128.29.130, Ubuntu 24.04, 4 vCPU / 7.8 GB).
Everything below the historical section describes that box. The project moved
here from glinteco-server (206.189.151.178); see the migration runbook for the
database and cutover steps.

What differs from glinteco-server, and drives most of the changes below:

| | glinteco-server | gli-toptal-apps |
|---|---|---|
| node | v22.22.0 via nvm | v22.21.0, system, `/usr/bin` |
| yarn | 1.22.22 | 4.12.0 corepack shim — must be pinned |
| strapi port | 1337 | 1340 (1337/1338/1339 taken) |
| next port | 3002 | 3003 (3000/3001/3002 taken) |
| certs | issued in place | copied from glinteco-server |

---

## Historical — the old apex vhost on glinteco-server

Kept for reference only. This served a static SPA at the apex, from a
different project (`joy-nurture-homes-main-lovable`) that stays on the old
box. Nothing below reproduces it.

```
server {
    server_name holisticvn.com.au;

    root /home/ubuntu/joy-nurture-homes-main-lovable/dist;
    index index.html;

    # Gzip
    gzip on;
    gzip_comp_level 6;
    gzip_min_length 1024;
    gzip_types
        text/plain
        text/css
        text/javascript
        application/javascript
        application/json
        application/xml
        image/svg+xml
        font/woff2;

    # Cache tĩnh cho assets (hash file)
    location ~* \.(?:js|css|png|jpg|jpeg|gif|svg|ico|webp|woff2)$ {
        access_log off;
        expires 30d;
        add_header Cache-Control "public, max-age=2592000, immutable";
        try_files $uri =404;
    }

    # Không cache index.html để luôn nhận bản mới
    location = /index.html {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
        add_header Pragma "no-cache";
        add_header Expires "0";
        try_files $uri =404;
    }

    # SPA fallback
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Bảo mật cơ bản
    add_header X-Content-Type-Options nosniff;
    add_header X-Frame-Options SAMEORIGIN;
    add_header Referrer-Policy strict-origin-when-cross-origin;
    add_header X-XSS-Protection "1; mode=block";
    listen 443 ssl; # managed by Certbot

    ssl_certificate /etc/letsencrypt/live/holisticvn.com.au/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/holisticvn.com.au/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot

}
server {
    if ($host = holisticvn.com.au) {
        return 301 https://$host$request_uri;
    } # managed by Certbot


    listen 80;
    server_name holisticvn.com.au;
    return 404; # managed by Certbot
}
```

---

## supervisor — gli-toptal-apps

```
; /etc/supervisor/conf.d/aus-holistic.conf
; Host: gli-toptal-apps
; Deploy root: /home/ubuntu/aus-holistic-vn
; Ports: strapi 1340 (from strapi/.env), next 3003
; Logs dir must exist first: mkdir -p /home/ubuntu/aus-holistic-vn/logs

[program:api-aus-holistic]
command=/bin/bash -lc 'set -a && [ -f .env ] && source .env; set +a && exec yarn start'
directory=/home/ubuntu/aus-holistic-vn/strapi
user=ubuntu
; No nvm on this box — node v22.21.0 is the system one in /usr/bin, so the
; PATH is short. Still absolute: ~/.bashrc returns early for non-interactive
; shells, and an empty PATH gives "exec: yarn: not found" and a FATAL
; "Exited too quickly".
environment=NODE_ENV="production",HOME="/home/ubuntu",PATH="/usr/local/bin:/usr/bin:/bin"
autostart=true
autorestart=true
startsecs=10
startretries=10
stopasgroup=true
killasgroup=true
stopsignal=TERM
stopwaitsecs=30
stdout_logfile=/home/ubuntu/aus-holistic-vn/logs/strapi_stdout.log
stderr_logfile=/home/ubuntu/aus-holistic-vn/logs/strapi_stderr.log
stdout_logfile_maxbytes=50MB
stderr_logfile_maxbytes=50MB
stdout_logfile_backups=10
stderr_logfile_backups=10


; Serves holisticvn.com.au, the apex. Served staging.holisticvn.com.au on the
; old box until the landingpage was promoted to production.
; Port 3003, NOT 3002 — on this box 3000, 3001 and 3002 are all taken by the
; viet-plastic, wsps and AU-campaign next servers.
[program:frontend-aus-holistic]
command=/bin/bash -lc 'set -a && [ -f .env ] && source .env; set +a && exec yarn start -p 3003'
directory=/home/ubuntu/aus-holistic-vn/landingpage
user=ubuntu
environment=NODE_ENV="production",HOME="/home/ubuntu",PORT="3003",PATH="/usr/local/bin:/usr/bin:/bin"
autostart=true
autorestart=true
startsecs=10
startretries=10
stopasgroup=true
killasgroup=true
stopsignal=TERM
stopwaitsecs=30
stdout_logfile=/home/ubuntu/aus-holistic-vn/logs/landingpage_stdout.log
stderr_logfile=/home/ubuntu/aus-holistic-vn/logs/landingpage_stderr.log
stdout_logfile_maxbytes=50MB
stderr_logfile_maxbytes=50MB
stdout_logfile_backups=10
stderr_logfile_backups=10


; No [group:] stanza on purpose — adding one renames the programs to
; "aus-holistic:api-aus-holistic", which breaks the bare names deploy.sh uses.
```

apply:
```
mkdir -p /home/ubuntu/aus-holistic-vn/logs
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl status api-aus-holistic frontend-aus-holistic

# Both must answer locally before nginx is put in front of them.
curl -s -o /dev/null -w 'strapi %{http_code}\n' http://127.0.0.1:1340/_health
curl -s -o /dev/null -w 'next   %{http_code}\n' http://127.0.0.1:3003/
```

## nginx — gli-toptal-apps

File: `/etc/nginx/sites-available/holisticvn.com.au.conf`, then symlink it into
`sites-enabled/` — unlike on the old box, nothing is symlinked here yet.

Both vhosts listen on 443 from the start, against certificates **copied** from
glinteco-server rather than freshly issued. That ordering is deliberate: DNS
still points at the old server while this is being set up, so certbot cannot
validate either name here, and nginx refuses to start against a cert path that
does not exist. Copying first means the DNS flip is the only cutover step and
there is no window where the sites are reachable but untrusted.

`options-ssl-nginx.conf` and `ssl-dhparams.pem` already exist on this box from
the other certbot-managed sites, so what has to come across is the two
`live/` + `archive/` + `renewal/` sets, plus the ACME account that issued
them — see step 1 for why the account is not optional.

```
# ---------------------------------------------------------------------------
# landingpage — holisticvn.com.au -> next on 127.0.0.1:3003
#
# Port 3003, not 3002: on this box 3000, 3001 and 3002 are the viet-plastic,
# wsps and AU-campaign next servers, all long-running.
#
# No gzip block here: Next compresses its own responses (compress: true is
# the default), so nginx would be re-compressing already-gzipped bodies.
# ---------------------------------------------------------------------------
upstream landingpage-aus-holistic-upstream {
    server 127.0.0.1:3003;
}

server {
    server_name holisticvn.com.au;

    # Bảo mật cơ bản. `always` so they survive on error responses too.
    add_header X-Content-Type-Options nosniff always;
    add_header X-Frame-Options SAMEORIGIN always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;
    add_header X-XSS-Protection "1; mode=block" always;

    # No X-Robots-Tag: unlike the old staging vhost, the apex must be indexable.

    # Hashed build assets are immutable; let nginx cache them hard.
    # add_header inside a location DROPS the server-level headers above,
    # so the one that still matters for static files is repeated here.
    location /_next/static/ {
        proxy_pass http://landingpage-aus-holistic-upstream;
        proxy_set_header Host $host;
        access_log off;
        expires 30d;
        add_header Cache-Control "public, max-age=2592000, immutable";
        add_header X-Content-Type-Options nosniff always;
    }

    location / {
        proxy_pass http://landingpage-aus-holistic-upstream;
        proxy_redirect off;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";

        proxy_read_timeout 600s;
        proxy_connect_timeout 175s;

        access_log /var/log/nginx/holisticvn.com.au_access.log;
        error_log  /var/log/nginx/holisticvn.com.au_error.log;
    }

    listen 443 ssl;
    ssl_certificate /etc/letsencrypt/live/holisticvn.com.au/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/holisticvn.com.au/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;
}

server {
    listen 80;
    server_name holisticvn.com.au;
    return 301 https://$host$request_uri;
}

# www.holisticvn.com.au already resolves, but the apex certificate covers
# holisticvn.com.au ONLY, so https://www fails the TLS handshake. This
# redirects plain HTTP; to redirect HTTPS too, expand the cert AFTER the DNS
# flip (certbot has to be able to validate the name from this box)
#   sudo certbot --nginx -d holisticvn.com.au -d www.holisticvn.com.au
# and then add www.holisticvn.com.au to the server_name on the 443 block above.
server {
    listen 80;
    server_name www.holisticvn.com.au;
    return 301 https://holisticvn.com.au$request_uri;
}

# ---------------------------------------------------------------------------
# api — api.holisticvn.com.au -> strapi on 127.0.0.1:1340
#
# Port 1340, not 1337: 1337, 1338 and 1339 are the viet-plastic, AU-campaign
# and wsps strapi instances.
# ---------------------------------------------------------------------------
upstream api-aus-holistic-upstream {
    server 127.0.0.1:1340;
}

server {
    server_name api.holisticvn.com.au;

    # Strapi upload limit — nginx defaults to 1M, which 413s most admin images.
    client_max_body_size 50M;

    # Media served straight off disk, bypassing node entirely.
    # This is the strapi folder the API writes uploads into.
    location /uploads/ {
        alias /home/ubuntu/aus-holistic-vn/strapi/public/uploads/;
        access_log off;
        expires 30d;
        add_header Cache-Control "public, max-age=2592000, immutable";
    }

    location / {
        proxy_pass http://api-aus-holistic-upstream;
        proxy_redirect off;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";

        # Generous, but this box is not the constraint the old one was:
        # admin bundle and media writes just take their time.
        proxy_read_timeout 600s;
        proxy_connect_timeout 175s;

        access_log /var/log/nginx/api.holisticvn.com.au_access.log;
        error_log  /var/log/nginx/api.holisticvn.com.au_error.log;
    }

    listen 443 ssl;
    ssl_certificate /etc/letsencrypt/live/api.holisticvn.com.au/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.holisticvn.com.au/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;
}

server {
    listen 80;
    server_name api.holisticvn.com.au;
    return 301 https://$host$request_uri;
}

# ---------------------------------------------------------------------------
# staging.holisticvn.com.au — RETIRED, not carried over to this box
#
# The landingpage was promoted to the apex, and there is only one Next
# process, so there is nothing left for a staging vhost to point at. Pointing
# it at the same upstream would serve the identical site under a second
# indexable-by-accident hostname.
#
# With no vhost matching it, requests to staging.* land on the default server
# in sites-enabled/default. Delete the staging DNS A record so it stops
# resolving, and on the OLD box run
#   sudo certbot delete --cert-name staging.holisticvn.com.au
# so renewals stop being attempted for a name that no longer validates.
#
# To bring real staging back later: a second checkout on its own port with
# its own supervisor program, then a vhost like the apex one pointing at that
# port — keeping the X-Robots-Tag "noindex, nofollow" header it had.
# ---------------------------------------------------------------------------
```

apply — certificates first, then nginx, then DNS:
```
# 1. Copy — NOT re-issue. Nothing here talks to Let's Encrypt. certbot could
#    not issue for these names from the new box anyway: validation requires
#    the ACME server to reach the domain, and DNS still points at the old one
#    until step 4.
#
#    Run from your Mac; it holds both SSH aliases. staging is not copied — it
#    is retired.
#
#    One tarball, paths written out in full. Do NOT put the account path in a
#    shell variable: it is expanded by your LOCAL shell inside the ssh quotes,
#    so running the ssh line on its own sends an empty path and tar answers
#    "Cowardly refusing to create an empty archive".
#
#    What goes in, and why each part is needed:
#      accounts/... — the ACME account that issued both certs. The old box uses
#        f5b9b482..., this box had only c4e0b7c0..., and renewal/*.conf names
#        the issuing account. Without it the certs SERVE fine but `certbot
#        renew` fails in ~60 days on an unregistered account and they expire.
#      live/    — symlinks only.
#      archive/ — the actual PEMs those symlinks point at. tar preserves
#        symlinks as symlinks, so live/ without archive/ leaves nginx pointing
#        at dangling links and refusing to start.
#      renewal/ — what `certbot renew` reads.
ssh glinteco-server 'sudo tar -czf /tmp/le-holistic.tgz -C /etc/letsencrypt \
  accounts/acme-v02.api.letsencrypt.org/directory/f5b9b482a8531634c83da1c75e006a63 \
  live/holisticvn.com.au archive/holisticvn.com.au renewal/holisticvn.com.au.conf \
  live/api.holisticvn.com.au archive/api.holisticvn.com.au renewal/api.holisticvn.com.au.conf \
  && sudo chown ubuntu /tmp/le-holistic.tgz'

scp glinteco-server:/tmp/le-holistic.tgz /tmp/
scp /tmp/le-holistic.tgz gli-toptal-apps:/tmp/
ssh gli-toptal-apps 'sudo tar -xzf /tmp/le-holistic.tgz -C /etc/letsencrypt'

# Verify before moving on: both must report MATCH.
ssh gli-toptal-apps 'for d in holisticvn.com.au api.holisticvn.com.au; do
  C=$(sudo openssl x509 -in /etc/letsencrypt/live/$d/cert.pem -noout -pubkey | sha256sum)
  K=$(sudo openssl pkey -in /etc/letsencrypt/live/$d/privkey.pem -pubout | sha256sum)
  [ "$C" = "$K" ] && echo "$d MATCH" || echo "$d MISMATCH"
done; sudo certbot certificates | sed -n "/holisticvn/,/Private Key/p"'

# The tarball holds private keys — delete it from all three machines.
rm -f /tmp/le-holistic.tgz
ssh glinteco-server 'rm -f /tmp/le-holistic.tgz'
ssh gli-toptal-apps 'sudo rm -f /tmp/le-holistic.tgz'

# 2. Install the vhost. On gli-toptal-apps:
sudo nano /etc/nginx/sites-available/holisticvn.com.au.conf   # paste the block above
sudo ln -s /etc/nginx/sites-available/holisticvn.com.au.conf /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

# 3. Exercise the real hostnames before DNS moves, from your Mac.
sudo sh -c 'printf "178.128.29.130 holisticvn.com.au api.holisticvn.com.au\n" >> /etc/hosts'
curl -sI https://holisticvn.com.au/              # expect 200, served by next
curl -sI https://api.holisticvn.com.au/_health   # expect 204
curl -sI https://api.holisticvn.com.au/admin     # expect 200
# then remove those lines from /etc/hosts

# 4. Repoint DNS at Crazy Domains: A records for the apex and api ->
#    178.128.29.130. TTL is already 300s.

# 5. Only after DNS has moved can Let's Encrypt validate these names against
#    this box, so this is the first moment the dry run is meaningful. It
#    exercises the copied account from step 1a — if it errors on the account,
#    that copy was missed.
sudo certbot certificates | grep -A3 holisticvn
sudo certbot renew --dry-run

# 6. Optional tidy-up, any time after step 5 passes. Re-issuing under this
#    box's own account leaves one account here instead of two; the copied
#    cert covers the site throughout, so there is no downtime.
#    sudo certbot --nginx -d holisticvn.com.au --force-renewal
#    sudo certbot --nginx -d api.holisticvn.com.au --force-renewal
```

Prerequisites:
- DNS A records `holisticvn.com.au` and `api.holisticvn.com.au` ->
  178.128.29.130. Until step 4 they still point at 206.189.151.178, which is
  why step 3 uses a hosts entry.
- `strapi/config/server.ts` needs `proxy: true`, otherwise Strapi sits behind
  TLS termination believing it is on http:// and emits http:// links in admin
  redirects and password-reset emails.
- `strapi/.env` needs `HOST=127.0.0.1` and `PORT=1340`; the vhosts above proxy
  to loopback, matching every other app on this box.
- `landingpage/.env` needs `NEXT_PUBLIC_SITE_URL=https://holisticvn.com.au`
  and a REBUILD. NEXT_PUBLIC_* values are inlined into .next at build time,
  so editing the file after `yarn build` changes nothing — the site would
  keep emitting the old canonical and metadata URLs.
- `"packageManager": "yarn@1.22.22"` in `strapi/package.json` and
  `landingpage/package.json`. Bare `yarn` on this box is a corepack shim
  resolving to 4.12.0, which rewrites the v1 lockfiles and can switch the
  project to PnP — including under supervisor's `yarn start`.

Rollback: point the two A records back at 206.189.151.178. The old server
still has its code, build, uploads and vhosts, so it resumes serving as soon
as DNS propagates. Nothing here modifies it until the decommission step.
