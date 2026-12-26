# qa-repo

Layout next to the context repo:

    workspace/
      analytic-context-repo/
      qa-repo/

## Setup
    npm install
    npx playwright install chromium
    cp .env.example .env      # fill in
    npm run check
    npm test

## Ticket flow
/qa:explore → /qa:propose → QA review → /qa:apply → /qa:verify → /qa:close

## To fill in
- fixtures/auth.ts: real login for your identity provider
- tests/ui/auth.setup.ts: your login page
- .mcp.json (from .mcp.json.example) and Zephyr access
- k8s/job.yaml: namespace, image, service URL, secret
- Commit package-lock.json after the first install, then use npm ci
