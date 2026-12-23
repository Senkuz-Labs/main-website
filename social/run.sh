# Runs inside the Playwright container: installs tools outside the repo, then renders.
set -e
cd /tmp
npm i --silent playwright@1.55.0 @fontsource-variable/space-grotesk @fontsource-variable/inter @fontsource/ibm-plex-mono
cp /app/social/render.mjs /tmp/render.mjs
cd /app && node /tmp/render.mjs
