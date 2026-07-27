#!/bin/bash
# Cloudflare Tunnel for public URL (free, no rate limits)
# Prerequisites: cloudflared installed
# Install: https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/

set -e

echo "🚀 Starting Cloudflare Tunnel..."

# Check if cloudflared is available
if ! command -v cloudflared &> /dev/null; then
    echo "❌ cloudflared not found. Downloading..."
    curl -fsSL -o cloudflared.exe https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe
    chmod +x cloudflared.exe
    CLOUDFLARED="./cloudflared.exe"
else
    CLOUDFLARED="cloudflared"
fi

echo "🔗 Creating tunnel to http://localhost:8080..."
$CLOUDFLARED tunnel --url http://localhost:8080
