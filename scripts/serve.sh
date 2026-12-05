#!/usr/bin/env bash
# Restart the production server on port 3100 (kills any previous next-server on that port).
pkill -f "next-server" 2>/dev/null; sleep 1
cd "$(dirname "$0")/.." && nohup npx next start -p 3100 > /tmp/next.log 2>&1 &
for i in $(seq 1 30); do curl -s -o /dev/null localhost:3100/en && exit 0; sleep 0.5; done
echo "server did not start"; exit 1
