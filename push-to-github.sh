#!/bin/bash

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}🌈 Rainbow Bridge School - GitHub Push Helper${NC}"
echo -e "${BLUE}================================================${NC}\n"

# Check if token is set
echo -e "${YELLOW}To push to GitHub, you need a Personal Access Token.${NC}\n"

echo -e "${BLUE}Step 1: Create Personal Access Token${NC}"
echo -e "1. Open: https://github.com/settings/tokens"
echo -e "2. Click 'Generate new token' → 'Generate new token (classic)'"
echo -e "3. Name: school-project"
echo -e "4. Select scope: repo (full control)"
echo -e "5. Click 'Generate token'"
echo -e "6. Copy the token (save it somewhere safe!)"
echo -e ""

echo -e "${BLUE}Step 2: When ready, enter your token below:${NC}"
echo -en "GitHub Personal Access Token: "
read -s TOKEN
echo ""

if [ -z "$TOKEN" ]; then
    echo -e "${YELLOW}No token provided. Exiting.${NC}"
    exit 1
fi

# Store the token for future use
echo "https://noorullhasann:${TOKEN}@github.com" > ~/.git-credentials
echo -e "${GREEN}✅ Token saved for future use${NC}\n"

# Push to GitHub
echo -e "${BLUE}Step 3: Pushing to GitHub...${NC}"
cd /Users/syed/Desktop/Projects/school_fullstack_project

GIT_ASKPASS=echo GIT_PASSWORD="${TOKEN}" git push -u origin main

if [ $? -eq 0 ]; then
    echo -e "\n${GREEN}✅ Successfully pushed to GitHub!${NC}"
    echo -e "${GREEN}View your repo: https://github.com/noorullhasann/school-fullstack-project${NC}"
else
    echo -e "\n${YELLOW}⚠️ Push failed. Check your token and try again.${NC}"
fi