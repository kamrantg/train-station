#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}================================${NC}"
echo -e "${BLUE}Docker Load & Setup Script${NC}"
echo -e "${BLUE}(Run this on Ubuntu server)${NC}"
echo -e "${BLUE}================================${NC}\n"

# Check if file is provided
if [ $# -eq 0 ]; then
    echo -e "${RED}Usage: $0 <tar.gz-file>${NC}"
    echo -e "${BLUE}Example: $0 train-station_20250216_120000.tar.gz${NC}\n"
    exit 1
fi

TAR_FILE="$1"
PROJECT_DIR="/opt/train-station"

# Check if file exists
if [ ! -f "$TAR_FILE" ]; then
    echo -e "${RED}✗ File not found: $TAR_FILE${NC}\n"
    exit 1
fi

echo -e "${YELLOW}[1/4] Loading Docker image from tar.gz...${NC}\n"

if gunzip -c "$TAR_FILE" | docker load; then
    echo -e "${GREEN}✓ Image loaded successfully${NC}\n"
else
    echo -e "${RED}✗ Failed to load image${NC}"
    exit 1
fi

echo -e "${YELLOW}[2/4] Verifying image...${NC}\n"

if docker images | grep -q "train-station"; then
    echo -e "${GREEN}✓ Image verified${NC}\n"
    docker images | grep "train-station"
    echo ""
else
    echo -e "${RED}✗ Image not found${NC}"
    exit 1
fi

echo -e "${YELLOW}[3/4] Setting up project directory...${NC}\n"

# Create project directory
if [ ! -d "$PROJECT_DIR" ]; then
    echo -e "${BLUE}Creating directory: $PROJECT_DIR${NC}"
    sudo mkdir -p "$PROJECT_DIR"
    sudo chown -R $(whoami):$(whoami) "$PROJECT_DIR"
fi

echo -e "${GREEN}✓ Project directory ready: $PROJECT_DIR${NC}\n"

echo -e "${YELLOW}[4/4] Checking Docker setup...${NC}\n"

# Check docker daemon
if ! sudo docker ps > /dev/null 2>&1; then
    echo -e "${RED}✗ Docker daemon is not running${NC}"
    echo -e "${BLUE}Start Docker with: sudo systemctl start docker${NC}\n"
    exit 1
fi

echo -e "${GREEN}✓ Docker daemon is running${NC}\n"

# Display next steps
echo -e "${BLUE}================================${NC}"
echo -e "${GREEN}Setup Complete!${NC}"
echo -e "${BLUE}================================${NC}\n"

echo -e "${YELLOW}📋 Next Steps:${NC}\n"

echo -e "${BLUE}Option 1: Run with docker-compose (Recommended)${NC}"
echo -e "  1. Copy docker-compose.yml to $PROJECT_DIR:"
echo -e "     ${GREEN}scp docker-compose.yml user@server:$PROJECT_DIR/${NC}"
echo -e "  2. Copy .env or .env.example to $PROJECT_DIR:"
echo -e "     ${GREEN}scp .env.example user@server:$PROJECT_DIR/.env${NC}"
echo -e "  3. Edit the .env file on server and start:"
echo -e "     ${GREEN}cd $PROJECT_DIR && docker-compose up -d${NC}\n"

echo -e "${BLUE}Option 2: Run directly with docker${NC}"
echo -e "  ${GREEN}docker run -d --name train-station -p 3000:3000 train-station:latest${NC}\n"

echo -e "${YELLOW}🔍 Useful Commands:${NC}"
echo -e "  Check running containers:"
echo -e "    ${GREEN}docker ps${NC}"
echo -e "  View container logs:"
echo -e "    ${GREEN}docker logs -f train-station${NC}"
echo -e "  Stop container:"
echo -e "    ${GREEN}docker stop train-station${NC}"
echo -e "  Remove container:"
echo -e "    ${GREEN}docker rm train-station${NC}\n"

echo -e "${YELLOW}🌐 Access the app:${NC}"
echo -e "  Direct: http://localhost:3000"
echo -e "  Via Nginx Proxy Manager: https://your-domain.com\n"

echo -e "${GREEN}Done!${NC}\n"
