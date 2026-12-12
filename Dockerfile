FROM nginxinc/nginx-unprivileged:alpine@sha256:b5047b9b76845eac124358373c6852377c52e4b05834a47647e955dd91cb8f1e

COPY index.html election-2026.html /usr/share/nginx/html/
COPY site.css council-votes.html council-votes.js council-votes.json /usr/share/nginx/html/

EXPOSE 8080
