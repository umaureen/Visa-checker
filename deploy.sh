#!/usr/bin/env bash
# Copies the static site to both web servers behind the load balancer.
# Usage: ./deploy.sh   (edit the variables below to match your servers first)
set -e

SSH_USER="ubuntu"
SSH_KEY="$HOME/.ssh/id_rsa"
REMOTE_PATH="/var/www/html"
SERVERS=("44.204.20.63" "3.86.249.234")   # web-01, web-02
FILES=(index.html styles.css script.js config.js api-key.js)

for host in "${SERVERS[@]}"; do
  echo "Deploying to $host ..."
  scp -i "$SSH_KEY" "${FILES[@]}" "$SSH_USER@$host:$REMOTE_PATH/"
  ssh -i "$SSH_KEY" "$SSH_USER@$host" "sudo systemctl reload nginx"
done

echo "Done. Both web-01 and web-02 are serving the latest build."
