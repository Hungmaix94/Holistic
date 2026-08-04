old aus-holistic server config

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

current aus-holistic supervisor config
```
; /etc/supervisor/conf.d/aus-holistic.conf
; Deploy root: /home/ubuntu/aus-holistic-vn
; Ports: strapi 1337 (from strapi/.env), next 3001
; Logs dir must exist first: mkdir -p /home/ubuntu/aus-holistic-vn/logs

[program:api-aus-holistic]
command=/bin/bash -lc 'set -a && [ -f .env ] && source .env; set +a && exec yarn start'
directory=/home/ubuntu/aus-holistic-vn/strapi
user=ubuntu
; PATH must be absolute: ~/.bashrc returns early for non-interactive shells
; before nvm loads, so supervisor would otherwise get system node v12 and no
; yarn -> "exec: yarn: not found", FATAL "Exited too quickly".
environment=NODE_ENV="production",HOME="/home/ubuntu",PATH="/home/ubuntu/.nvm/versions/node/v22.22.0/bin:/usr/local/bin:/usr/bin:/bin"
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


; Serves staging.holisticvn.com.au.
; Port 3002, NOT 3001 — 3001 is camera-ai-detection and 3000 is
; ai-breast-cancer-detection, both long-running on this box.
[program:frontend-aus-holistic]
command=/bin/bash -lc 'set -a && [ -f .env ] && source .env; set +a && exec yarn start -p 3002'
directory=/home/ubuntu/aus-holistic-vn/landingpage
user=ubuntu
environment=NODE_ENV="production",HOME="/home/ubuntu",PORT="3002",PATH="/home/ubuntu/.nvm/versions/node/v22.22.0/bin:/usr/local/bin:/usr/bin:/bin"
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
sudo supervisorctl restart frontend-aus-holistic
```

new nginx config — everything in one file

File: `/etc/nginx/sites-available/holisticvn.com.au.conf`
(already symlinked into `sites-enabled/`)

The landingpage blocks are unchanged; the api vhost is appended to the same
file. Paste this as the WHOLE file, replacing the current contents.

The api block listens on 80 only for now, carrying its full proxy config.
nginx will not start referencing a cert that does not exist yet, and
`certbot --nginx` CLONES this server block to 443 — so the proxy config has to
be complete here, or the resulting SSL vhost inherits a stub.
```
# ---------------------------------------------------------------------------
# landingpage — holisticvn.com.au (static SPA, unchanged)
# ---------------------------------------------------------------------------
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

# ---------------------------------------------------------------------------
# api — api.holisticvn.com.au -> strapi on 127.0.0.1:1337
# ---------------------------------------------------------------------------
upstream api-aus-holistic-upstream {
    server 127.0.0.1:1337;
}

server {
    listen 80;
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

        # Admin panel bundle + media uploads are slow on a 1.9G box.
        proxy_read_timeout 600s;
        proxy_connect_timeout 175s;

        access_log /var/log/nginx/api.holisticvn.com.au_access.log;
        error_log  /var/log/nginx/api.holisticvn.com.au_error.log;
    }
}

# ---------------------------------------------------------------------------
# staging landingpage — staging.holisticvn.com.au -> next on 127.0.0.1:3002
# Port 3002, not 3001: 3001 is camera-ai-detection, 3000 is
# ai-breast-cancer-detection, both already listening on this box.
# ---------------------------------------------------------------------------
upstream staging-aus-holistic-upstream {
    server 127.0.0.1:3002;
}

server {
    listen 80;
    server_name staging.holisticvn.com.au;

    # Staging is not for the public or for search engines.
    add_header X-Robots-Tag "noindex, nofollow" always;

    # Hashed build assets are immutable; let nginx cache them hard.
    location /_next/static/ {
        proxy_pass http://staging-aus-holistic-upstream;
        proxy_set_header Host $host;
        access_log off;
        expires 30d;
        add_header Cache-Control "public, max-age=2592000, immutable";
    }

    location / {
        proxy_pass http://staging-aus-holistic-upstream;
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

        access_log /var/log/nginx/staging.holisticvn.com.au_access.log;
        error_log  /var/log/nginx/staging.holisticvn.com.au_error.log;
    }
}
```

apply + issue certs:
```
sudo cp /etc/nginx/sites-available/holisticvn.com.au.conf \
        /etc/nginx/sites-available/holisticvn.com.au.conf.bak
sudo nano /etc/nginx/sites-available/holisticvn.com.au.conf   # paste the block above
sudo nginx -t && sudo systemctl reload nginx

# Both must answer 200 over plain HTTP before certbot runs, or the
# ACME challenge fails and burns a Let's Encrypt attempt.
curl -I http://api.holisticvn.com.au/admin
curl -I http://staging.holisticvn.com.au/

sudo certbot --nginx -d api.holisticvn.com.au -d staging.holisticvn.com.au

curl -I https://api.holisticvn.com.au/admin     # expect 200 over TLS
curl -I https://staging.holisticvn.com.au/      # expect 200 over TLS
```

certbot then rewrites the api block in place: moves it to `listen 443 ssl`,
adds the cert lines, and appends an 80 -> 443 redirect server. The apex
holisticvn.com.au cert is separate and untouched.

Prerequisites:
- DNS A record `api.holisticvn.com.au` -> 206.189.151.178 (done, verified
  resolving from the server).
- `strapi/config/server.ts` needs `proxy: true`, otherwise Strapi sits behind
  TLS termination believing it is on http:// and emits http:// links in admin
  redirects and password-reset emails.

example config nextjs + strapi cms
```
server {
    listen 80;
    server_name api.wsps.glinteco.com wsps.glinteco.com;
    # Để ACME challenge chạy ổn, không redirect tất cả ở đây
    location / { return 404; }
}

# Upstream tới Gunicorn (Unix socket)
upstream api.wsps.glinteco.com-upstream {
    server 127.0.0.1:1339;
}

# Upstream tới Gunicorn (Unix socket)
upstream wsps.glinteco.com-upstream {
    server 127.0.0.1:3002;
}

server {
    listen 443 ssl;
    server_name api.wsps.glinteco.com api.westernsydneypianoschool.com;

    # Native ACME: tự động cấp & gia hạn chứng chỉ cho server_name này
    acme_certificate letsencrypt;     # có thể thêm key=rsa:2048 nếu muốn RSA

    # Lấy cert/key từ biến do module cung cấp
    ssl_certificate /etc/letsencrypt/live/api.westernsydneypianoschool.com/fullchain.pem; # managed by Cer>
    ssl_certificate_key /etc/letsencrypt/live/api.westernsydneypianoschool.com/privkey.pem; # managed by C>
    ssl_certificate_cache max=2;

    # Proxy tới Django qua Gunicorn
    location / {
        proxy_read_timeout 600s;
        proxy_connect_timeout 175s;
        proxy_pass http://api.wsps.glinteco.com-upstream;
        proxy_redirect off;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        access_log /var/log/nginx/api.wsps.glinteco.com_access.log;
        error_log /var/log/nginx/wsps.glinteco.com_error.log;
    }

    # Static & Media
    #location /static/ { alias /home/ubuntu/maivietland/erp/staticfiles/; access_log off; }
    #location /media/  { alias /home/ubuntu/maivietland/erp/media/;       access_log off; }

    client_max_body_size 50M;

}

server {
    listen 443 ssl;
    server_name wsps.glinteco.com westernsydneypianoschool.com www.westernsydneypianoschool.com;

    # Native ACME: tự động cấp & gia hạn chứng chỉ cho server_name này
    acme_certificate letsencrypt;     # có thể thêm key=rsa:2048 nếu muốn RSA

    # Lấy cert/key từ biến do module cung cấp
    ssl_certificate /etc/letsencrypt/live/westernsydneypianoschool.com/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/westernsydneypianoschool.com/privkey.pem; # managed by Certb>
    ssl_certificate_cache max=2;

    # Proxy tới Django qua Gunicorn
    location / {
        proxy_read_timeout 600s;
        proxy_connect_timeout 175s;
        proxy_pass http://wsps.glinteco.com-upstream;
        proxy_redirect off;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        access_log /var/log/nginx/wsps.glinteco.com_access.log;
        error_log /var/log/nginx/wsps.glinteco.com_error.log;
    }

    # Static & Media
    #location /static/ { alias /home/ubuntu/maivietland/erp/staticfiles/; access_log off; }
    #location /media/  { alias /home/ubuntu/maivietland/erp/media/;       access_log off; }

    client_max_body_size 50M;
}
```

supervisor config
```
[program:api-wsps]
;command=/usr/bin/yarn start
command=/bin/bash -c 'set -a && source /home/ubuntu/Glinteco/wsps/strapi/.env && set +a && yarn start'
directory=/home/ubuntu/Glinteco/wsps/strapi
user=ubuntu
autostart=true
autorestart=true
startretries=10
stopasgroup=true
killasgroup=true
stdout_logfile=/home/ubuntu/Glinteco/wsps/logs/strapi_stdout.log
stderr_logfile=/home/ubuntu/Glinteco/wsps/logs/strapi_stderr.log
stdout_logfile_maxbytes=50MB
stderr_logfile_maxbytes=50MB
stdout_logfile_backups=10
stderr_logfile_backups=10


[program:frontend-wsps]
;command=/usr/bin/yarn start
command=/bin/bash -c 'set -a && source /home/ubuntu/Glinteco/wsps/landingpage/.env && set +a && yarn start'
directory=/home/ubuntu/Glinteco/wsps/landingpage
user=ubuntu
autostart=true
autorestart=true
startretries=10
stopasgroup=true
killasgroup=true
stdout_logfile=/home/ubuntu/Glinteco/wsps/logs/landingpage_stdout.log
stderr_logfile=/home/ubuntu/Glinteco/wsps/logs/landingpage_stderr.log
stdout_logfile_maxbytes=50MB
stderr_logfile_maxbytes=50MB
stdout_logfile_backups=10
stderr_logfile_backups=10
```