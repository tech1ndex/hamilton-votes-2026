FROM quay.io/nginx/nginx-unprivileged:stable-alpine@sha256:b21a4fb0c5ab736b3f6f6f268d1b99880a1e5b3d45bab58791280ec317aaa25d

COPY index.html election-2026.html /usr/share/nginx/html/
COPY site.css council-votes.html council-votes.js council-votes.json /usr/share/nginx/html/

EXPOSE 8080
