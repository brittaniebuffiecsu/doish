#!/bin/bash

# Configuration
PROJECT_ID="handy-digit-484915-u3"
APP_NAME="doish"
REGION="us-central1"

# Colors
GREEN='\033[0;32m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Starting Doish Deployment to Cloud Run...${NC}"

# Check for gcloud
if ! command -v gcloud &> /dev/null; then
    echo "❌ Error: gcloud CLI is not installed or not in PATH."
    echo "Please install Google Cloud SDK: https://cloud.google.com/sdk/docs/install"
    exit 1
fi

# Set Project
echo -e "${GREEN}📦 Setting Google Cloud Project to $PROJECT_ID...${NC}"
gcloud config set project $PROJECT_ID

# Build Container
echo -e "${GREEN}🏗️  Building Container Image...${NC}"
gcloud builds submit --tag gcr.io/$PROJECT_ID/$APP_NAME

# Deploy
echo -e "${GREEN}🚀 Deploying to Cloud Run...${NC}"
gcloud run deploy $APP_NAME \
  --image gcr.io/$PROJECT_ID/$APP_NAME \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated

echo -e "${GREEN}✅ Deployment Complete!${NC}"
