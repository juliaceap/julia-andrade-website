#!/usr/bin/env zsh
# Run this after: gh auth login --web -h github.com
set -e

WEBSITE_DIR="/Users/cliente/Library/CloudStorage/OneDrive-Personal/2026/AI Learning - VS Code/Applications 2026/Professional Website"
REPO_NAME="julia-andrade-website"

echo "📁 Moving into website directory..."
cd "$WEBSITE_DIR"

# Get GitHub username
GH_USER=$(gh api user --jq .login)
echo "✅ Logged in as: $GH_USER"

# Init git
echo "🔧 Initialising git repo..."
git init
git checkout -b main 2>/dev/null || git checkout main 2>/dev/null || true
git add .
git commit -m "feat: launch professional website with interactive portfolio" 2>/dev/null || echo "Nothing new to commit"

# Create repo on GitHub and push
echo "🚀 Creating GitHub repo: $REPO_NAME..."
gh repo create "$REPO_NAME" \
  --public \
  --description "Professional website of Julia Andrade, Ph.D. — Biomaterials Researcher" \
  --source=. \
  --remote=origin \
  --push \
  2>/dev/null || {
    # Repo may already exist — just push
    git remote add origin "https://github.com/$GH_USER/$REPO_NAME.git" 2>/dev/null || true
    git push -u origin main --force
  }

echo "⏳ Waiting for GitHub to register the repo..."
sleep 3

# Enable GitHub Pages using GitHub Actions as the build source
echo "🌐 Enabling GitHub Pages via GitHub Actions..."
gh api "repos/$GH_USER/$REPO_NAME/pages" \
  --method POST \
  --field build_type=workflow \
  --silent 2>/dev/null && echo "✅ Pages enabled!" || \
  echo "ℹ️  Pages may already be enabled or needs a moment — check: https://github.com/$GH_USER/$REPO_NAME/settings/pages"

echo ""
echo "🎉 Done! Your site will be live at:"
echo "   https://$GH_USER.github.io/$REPO_NAME"
echo ""
echo "GitHub Actions will deploy it automatically on every push to main."
echo "View the workflow run at: https://github.com/$GH_USER/$REPO_NAME/actions"
