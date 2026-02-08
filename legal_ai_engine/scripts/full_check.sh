#!/bin/bash
set -e

echo "[1/2] Running tests..."
NODE_ENV=test npm test

echo "[2/2] Checking API manually..."
if curl -s http://127.0.0.1:3000/health >/dev/null; then
  echo "API appears online."
else
  echo "API offline or not running."
fi

echo "legal_ai_engine full check complete."
