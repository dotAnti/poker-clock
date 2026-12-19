#!/bin/sh
# Run before each release: stamps index.html and version.json so open apps update themselves.
V=$(date -u +%Y%m%d%H%M)
sed -i.bak "s/const APP_VERSION='[0-9]*'/const APP_VERSION='$V'/" index.html && rm -f index.html.bak
printf '{"v":"%s"}\n' "$V" > version.json
echo "version $V"
