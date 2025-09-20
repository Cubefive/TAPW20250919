#!/bin/bash

# ----------------------------
# Safe GitHub push script
# ----------------------------

# Set your Git identity
git config --global user.name "Cubefive"
git config --global user.email "carl@cubefive.com"

# Initialize Git if not already
if [ ! -d ".git" ]; then
    git init
    echo "Initialized empty Git repository."
fi

# Add all new or modified files
git add .

# Commit changes (skip if nothing to commit)
if git diff-index --quiet HEAD --; then
    echo "No changes to commit."
else
    git commit -m "Update project files"
fi

# Set main branch
git branch -M main

# Ensure remote points to correct TAPW repo
if git remote | grep -q origin; then
    git remote set-url origin https://github.com/Cubefive/TAPW.git
else
    git remote add origin https://github.com/Cubefive/TAPW.git
fi

# Try to push safely
git push -u origin main || {
    echo "⚠️ Push failed. There may be conflicts on GitHub."
    echo "Please resolve conflicts manually or run 'git pull --rebase origin main' first."
}

echo "✅ Script finished. Local changes are now synced with GitHub (if no conflicts)."
