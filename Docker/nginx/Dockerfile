FROM nginx:alpine

COPY public /var/www/html/public

COPY Docker/nginx/default.conf /etc/nginx/conf.d/default.conf

# Replace any host-specific storage symlink with a container path
# RUN rm -f /var/www/html/public/storage \
#     && ln -s /var/www/html/storage/app/public /var/www/html/public/storage