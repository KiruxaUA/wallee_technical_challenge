# 1. Using the official Microsoft Playwright image as the base.
# This image comes with Node.js and all necessary browser dependencies pre-installed.
# The version tag matches the Playwright version in our package.json for consistency.
FROM mcr.microsoft.com/playwright:v1.55.0-jammy

# 2. Setting the working directory inside the container.
WORKDIR /app

# 3. Copying package.json and package-lock.json first.
# This leverages Docker's layer caching. 'npm install' will only re-run if these files change.
COPY package*.json ./

# 4. Installing the project dependencies (Playwright).
RUN npm install

# 5. Copying the rest of the project files (tests, pages, configs) into the container.
COPY . .

# 6. Setting the default command to execute when the container starts.
# This will run all the tests found in the /tests directory.
CMD ["npx", "playwright", "test"]