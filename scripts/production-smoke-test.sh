#!/usr/bin/env bash
set -e

# Production smoke test for driver module
BASE_URL="http://localhost"
# Assuming Nginx on port 80, server on 5000, but client proxies API internally.
# Use a test driver account (should exist in DB). Adjust credentials as needed.
USER_EMAIL="driver@test.com"
USER_PASS="driverpass"

# Login to obtain JWT
TOKEN=$(curl -s -X POST "$BASE_URL/api/auth/login" -H "Content-Type: application/json" -d "{\"email\":\"$USER_EMAIL\",\"password\":\"$USER_PASS\"}" | jq -r .token)
if [[ -z "$TOKEN" || "$TOKEN" == "null" ]]; then
  echo "Login failed"
  exit 1
fi

# Define driver routes to test (relative to client base)
routes=( "/driver" "/driver/my-trips" "/driver/fuel-entry" "/driver/expenses" "/driver/inspection" "/driver/notifications" "/driver/profile" "/driver/settings" "/driver/history" )

for r in "${routes[@]}"; do
  echo "Testing $r..."
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" -H "Authorization: Bearer $TOKEN" "$BASE_URL$r")
  if [[ "$STATUS" != "200" ]]; then
    echo "Route $r returned $STATUS"
    exit 1
  fi
done

echo "All production routes responded 200"
exit 0
