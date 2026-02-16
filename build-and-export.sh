#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="train-station"
REGISTRY="${PROJECT_NAME}"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
IMAGE_TAG="${TIMESTAMP}"
EXPORT_DIR="./docker-exports"
EXPORT_FILE="${EXPORT_DIR}/${PROJECT_NAME}_${IMAGE_TAG}.tar.gz"

echo -e "${BLUE}================================${NC}"
echo -e "${BLUE}Docker Build & Export Script${NC}"
echo -e "${BLUE}================================${NC}\n"

# Create export directory if it doesn't exist
mkdir -p "$EXPORT_DIR"

# Step 1: Build the Docker image
echo -e "${YELLOW}[1/3] Building Docker image...${NC}"
echo -e "${BLUE}Command: docker build -t ${REGISTRY}:${IMAGE_TAG} .${NC}\n"

if docker build -t "${REGISTRY}:${IMAGE_TAG}" .; then
    echo -e "${GREEN}✓ Image built successfully${NC}\n"
else
    echo -e "${RED}✗ Failed to build image${NC}"
    exit 1
fi

# Step 2: Export the image to tar.gz
echo -e "${YELLOW}[2/3] Exporting image to tar.gz...${NC}"
echo -e "${BLUE}File: ${EXPORT_FILE}${NC}\n"

if docker save "${REGISTRY}:${IMAGE_TAG}" | gzip > "$EXPORT_FILE"; then
    FILE_SIZE=$(du -h "$EXPORT_FILE" | cut -f1)
    echo -e "${GREEN}✓ Image exported successfully${NC}"
    echo -e "${BLUE}File size: ${FILE_SIZE}${NC}\n"
else
    echo -e "${RED}✗ Failed to export image${NC}"
    exit 1
fi

# Step 3: Tag the image as 'latest' (optional - also export this)
echo -e "${YELLOW}[3/3] Creating 'latest' tag...${NC}"
docker tag "${REGISTRY}:${IMAGE_TAG}" "${REGISTRY}:latest"
echo -e "${GREEN}✓ Tagged as 'latest'${NC}\n"

# Display instructions
echo -e "${BLUE}================================${NC}"
echo -e "${GREEN}Build Complete!${NC}"
echo -e "${BLUE}================================${NC}\n"

echo -e "${YELLOW}📦 Export Details:${NC}"
echo -e "  Image Name: ${REGISTRY}"
echo -e "  Image Tag: ${IMAGE_TAG}"
echo -e "  Export File: ${EXPORT_FILE}"
echo -e "  File Size: $(du -h "$EXPORT_FILE" | cut -f1)\n"

echo -e "${YELLOW}📋 Available Exports:${NC}"
ls -lh "$EXPORT_DIR" | tail -n +2 | awk '{print "  " $9 " (" $5 ")"}'
echo ""

echo -e "${YELLOW}🚀 Next Steps - Copy to Ubuntu Server:${NC}\n"

echo -e "${BLUE}1. Copy file to your server:${NC}"
echo -e "   ${GREEN}scp ${EXPORT_FILE} user@your-server:/path/to/destination/${NC}\n"

echo -e "${BLUE}2. On Ubuntu server, load the image:${NC}"
echo -e "   ${GREEN}gunzip -c ${PROJECT_NAME}_${IMAGE_TAG}.tar.gz | docker load${NC}\n"

echo -e "${BLUE}3. Verify the image is loaded:${NC}"
echo -e "   ${GREEN}docker images | grep ${PROJECT_NAME}${NC}\n"

echo -e "${BLUE}4. Run the container:${NC}"
echo -e "   ${GREEN}docker run -d --name train-station -p 3000:3000 ${REGISTRY}:${IMAGE_TAG}${NC}\n"

echo -e "${BLUE}5. Or use docker-compose (if copied to server):${NC}"
echo -e "   ${GREEN}docker-compose up -d${NC}\n"

echo -e "${YELLOW}📝 Docker Commands for Reference:${NC}"
echo -e "   ${BLUE}View local images:${NC} docker images | grep ${PROJECT_NAME}"
echo -e "   ${BLUE}Remove image:${NC} docker rmi ${REGISTRY}:${IMAGE_TAG}"
echo -e "   ${BLUE}View export files:${NC} ls -lh ${EXPORT_DIR}\n"

echo -e "${YELLOW}💾 To keep only the latest export and remove old ones:${NC}"
echo -e "   ${GREEN}cd ${EXPORT_DIR} && rm -f *.tar.gz && ls -lh${NC}\n"

echo -e "${GREEN}Done!${NC}\n"
