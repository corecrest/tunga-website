FROM node:24-alpine@sha256:116b800c3754b440ee0aa3ed2f20f5bf3d99a554bfd9adeea09ea8017f6e85f5 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY index.html tsconfig.json vite.config.mjs ./
COPY beta/ ./beta/
COPY src/ ./src/
COPY scripts/ ./scripts/
COPY public/ ./public/
ARG VITE_SITE_URL
ARG VITE_ANDROID_DOWNLOAD_URL
ARG VITE_ANDROID_DOWNLOAD_LABEL
ARG VITE_SUPPORT_URL
RUN npm run build

FROM node:24-alpine@sha256:116b800c3754b440ee0aa3ed2f20f5bf3d99a554bfd9adeea09ea8017f6e85f5 AS beta
WORKDIR /app
COPY server/beta.mjs ./
RUN mkdir /data && chown 1000:1000 /data
USER 1000:1000
CMD ["node", "beta.mjs"]

FROM nginx/nginx-unprivileged:stable-alpine@sha256:637c35e46af7bc0dd3d3bcf7162e004e13ab3b370fde7cd416e2ac410b5a985a
COPY docker/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist/ /var/www/tunga/
USER 101:101
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s CMD wget -q -T 2 -O /dev/null http://127.0.0.1:8080/ || exit 1
ENTRYPOINT ["nginx"]
CMD ["-g", "daemon off;"]
