#!/bin/bash

set -e

RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m'

pass() { echo -e "${GREEN}OK${NC} $1"; }
fail() { echo -e "${RED}FAIL${NC} $1"; exit 1; }

# Check Node.js
if ! command -v node &> /dev/null; then
  fail "Node.js is not installed"
fi

NODE_VERSION=$(node -v | sed 's/v//' | cut -d. -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
  fail "Node.js >= 20 required (found $(node -v))"
fi
pass "Node.js $(node -v)"

# Check pnpm
if ! command -v pnpm &> /dev/null; then
  fail "pnpm is not installed. Run: npm install -g pnpm"
fi
pass "pnpm $(pnpm -v)"

# Check dependencies
if [ ! -d "node_modules" ]; then
  fail "Dependencies not installed. Run: pnpm install"
fi
pass "Dependencies installed"

# Check dev server starts
echo "Starting dev server..."
pnpm dev &
DEV_PID=$!
sleep 5

if curl -s http://localhost:5173 > /dev/null 2>&1; then
  pass "Dev server starts on http://localhost:5173"
else
  kill $DEV_PID 2>/dev/null
  fail "Dev server failed to start"
fi

kill $DEV_PID 2>/dev/null
wait $DEV_PID 2>/dev/null

echo ""
echo -e "${GREEN}All checks passed! You're ready for the interview.${NC}"
