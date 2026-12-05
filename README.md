# Viara Finance

Viara Finance is a multi-currency personal finance app for Nigerian youths.

## Repository layout

```text
viara-finance/
  web/              React, TypeScript and Vite
  api/              Django REST Framework
viara-docs/         Product, architecture and phase prompts
docker-compose.yml
docs/adr/           Architecture decision records
```

## Local setup

1. Copy `.env.example` to `.env`.
2. Start PostgreSQL and Redis:
   ```powershell
   docker compose up postgres redis
   ```
3. Create and activate the Python environment:
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   python -m pip install -r viara-finance\api\requirements.txt
   ```
4. Start Django:
   ```powershell
   cd viara-finance\api
   python manage.py migrate
   python manage.py runserver
   ```
5. In another terminal, start the web app:
   ```powershell
   cd viara-finance\web
   npm install
   npm run dev
   ```

The web app runs at `http://localhost:5173`, the API at `http://localhost:8000`, health at `/api/v1/health/`, and OpenAPI at `/api/schema/`.

To run everything with Docker:

```powershell
docker compose up --build
```

## Tests

```powershell
# API
cd viara-finance\api
..\..\..\.venv\Scripts\python.exe manage.py test
..\..\..\.venv\Scripts\python.exe -m pytest

# Web
cd viara-finance\web
npm run test
npm run build
npm run lint
```

## Conventions

- Branches: `main`, `develop`, `feature/<phase>-<name>`, `fix/<name>`
- Commits: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `test:`)
- Money: integer minor units plus ISO currency code; no floats
- Secrets: environment variables only
