#!/bin/bash

echo "🔍 Verifying Flappy Bird Game Setup"
echo "===================================="
echo ""

ERRORS=0

# Check backend files
echo "📁 Checking backend files..."
BACKEND_FILES=(
    "backend/main.py"
    "backend/database.py"
    "backend/models.py"
    "backend/schemas.py"
    "backend/repository.py"
    "backend/init_db.py"
    "backend/requirements.txt"
    "backend/.env.example"
)

for file in "${BACKEND_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file"
    else
        echo "  ❌ $file - Missing!"
        ERRORS=$((ERRORS + 1))
    fi
done

# Check frontend files
echo ""
echo "📁 Checking frontend files..."
FRONTEND_FILES=(
    "frontend/app/page.tsx"
    "frontend/app/game/page.tsx"
    "frontend/app/leaderboard/page.tsx"
    "frontend/app/layout.tsx"
    "frontend/app/globals.css"
    "frontend/package.json"
    "frontend/tsconfig.json"
    "frontend/next.config.js"
    "frontend/tailwind.config.ts"
    "frontend/postcss.config.js"
)

for file in "${FRONTEND_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file"
    else
        echo "  ❌ $file - Missing!"
        ERRORS=$((ERRORS + 1))
    fi
done

# Check assets
echo ""
echo "📁 Checking game assets..."

SPRITE_COUNT=$(find frontend/public/sprites -name "*.png" 2>/dev/null | wc -l)
AUDIO_COUNT=$(find frontend/public/audio -name "*.ogg" 2>/dev/null | wc -l)
AUDIO_WAV_COUNT=$(find frontend/public/audio -name "*.wav" 2>/dev/null | wc -l)

echo "  🖼️  Sprites: $SPRITE_COUNT PNG files"
echo "  🔊 Audio: $AUDIO_COUNT OGG + $AUDIO_WAV_COUNT WAV files"

if [ $SPRITE_COUNT -lt 10 ]; then
    echo "  ⚠️  Warning: Few sprites found"
    ERRORS=$((ERRORS + 1))
fi

if [ $AUDIO_COUNT -lt 3 ]; then
    echo "  ⚠️  Warning: Few audio files found"
    ERRORS=$((ERRORS + 1))
fi

# Check required sprites
REQUIRED_SPRITES=(
    "frontend/public/sprites/yellowbird-downflap.png"
    "frontend/public/sprites/yellowbird-midflap.png"
    "frontend/public/sprites/yellowbird-upflap.png"
    "frontend/public/sprites/background-day.png"
    "frontend/public/sprites/base.png"
    "frontend/public/sprites/pipe-green.png"
    "frontend/public/sprites/message.png"
    "frontend/public/sprites/gameover.png"
)

echo ""
echo "📁 Checking required sprites..."
for sprite in "${REQUIRED_SPRITES[@]}"; do
    if [ -f "$sprite" ]; then
        echo "  ✅ $(basename $sprite)"
    else
        echo "  ❌ $(basename $sprite) - Missing!"
        ERRORS=$((ERRORS + 1))
    fi
done

# Check required audio
REQUIRED_AUDIO=(
    "frontend/public/audio/wing.ogg"
    "frontend/public/audio/point.ogg"
    "frontend/public/audio/hit.ogg"
    "frontend/public/audio/die.ogg"
)

echo ""
echo "📁 Checking required audio files..."
for audio in "${REQUIRED_AUDIO[@]}"; do
    if [ -f "$audio" ]; then
        echo "  ✅ $(basename $audio)"
    else
        echo "  ❌ $(basename $audio) - Missing!"
        ERRORS=$((ERRORS + 1))
    fi
done

# Check documentation
echo ""
echo "📁 Checking documentation..."
DOCS=(
    "README.md"
    "START_HERE.md"
    "SETUP_GUIDE.md"
    "PROJECT_STRUCTURE.md"
)

for doc in "${DOCS[@]}"; do
    if [ -f "$doc" ]; then
        echo "  ✅ $doc"
    else
        echo "  ❌ $doc - Missing!"
        ERRORS=$((ERRORS + 1))
    fi
done

# Check Docker files
echo ""
echo "📁 Checking Docker files..."
DOCKER_FILES=(
    "docker-compose.yml"
    "backend/Dockerfile"
    "frontend/Dockerfile"
)

for file in "${DOCKER_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file"
    else
        echo "  ❌ $file - Missing!"
        ERRORS=$((ERRORS + 1))
    fi
done

echo ""
echo "===================================="
if [ $ERRORS -eq 0 ]; then
    echo "✅ All checks passed! Ready to start!"
    echo ""
    echo "Next steps:"
    echo "  1. Read START_HERE.md"
    echo "  2. Run: ./quick-start.sh"
    echo "     OR: docker-compose up"
else
    echo "❌ Found $ERRORS issue(s). Please review and fix."
fi
echo "===================================="