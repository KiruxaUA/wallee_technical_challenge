#!/bin/bash

# Exit immediately if a command exits with a non-zero status.
set -e

# Define a name for our Docker image.
IMAGE_NAME="wallee-playwright-tests"

# --- Test Execution Cycle ---

# 1. Building the Docker image
# This command looks for the 'Dockerfile' in the current directory (.) and builds
# an image, tagging it with the name we defined in IMAGE_NAME.
echo "Building Docker image: $IMAGE_NAME..."
docker build -t "$IMAGE_NAME" .

# 2. Running the Playwright tests inside a new container
#    --rm      : Automatically removes the container when it exits, keeping things clean.
#    -v ...    : This is a volume mount. It maps the 'playwright-report' directory
#                from our local machine into the '/app/playwright-report' directory
#                inside the container. This is crucial for retrieving the test results.
echo "Running Playwright tests inside the container..."
docker run --rm \
  -v "$(pwd)/playwright-report:/app/playwright-report" \
  "$IMAGE_NAME"

# 3. Final confirmation message
echo ""
echo "Test execution complete."
echo "The HTML report is now available in the 'playwright-report' directory on your local machine."
echo "To view it, run: npx playwright show-report"