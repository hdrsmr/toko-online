#!/bin/sh
set -e

API_URL="${API_URL:-http://localhost:7777/api}"
printf 'window.API_URL = "%s";\n' "$API_URL" > /usr/share/nginx/html/config.js

exec nginx -g 'daemon off;'
