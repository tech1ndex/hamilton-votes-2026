FROM nginx:alpine

COPY index.html election-2026.html /usr/share/nginx/html/
COPY site.css council-votes.html council-votes.js council-votes.json /usr/share/nginx/html/

EXPOSE 80
