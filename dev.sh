#!/bin/bash

echo "🧹 Clearing Next.js cache..."
rm -rf .next
rm -rf node_modules/.cache
echo "✅ Cache cleared!"
echo ""
echo "🚀 Starting dev server..."
npm run dev
