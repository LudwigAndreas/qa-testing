# Image version must match @playwright/test in package.json
FROM mcr.microsoft.com/playwright:v1.63.0-noble
WORKDIR /qa
COPY package*.json ./
RUN npm install
COPY . .
CMD ["npx", "playwright", "test", "--project=api"]
