# KNGWoo Order Management Platform

## Tech stack

- Node.js and Express for the backend
- React (built with Vite) for the frontend
- Node's built-in test runner for the backend tests
- GitHub Actions to run those tests on every push

## Setup and running

You'll need Node.js 20 or newer. The app has two parts, a backend and a frontend, so you'll use two terminals.

### 1. Get the code

```bash
git clone <repository-url>
cd <repository-folder>
```

### 2. Start the backend

```bash
cd backend
npm install
```

The backend reads its settings from a `.env` file. There's an example you can copy:

```bash
# macOS / Linux
cp .env.example .env

# Windows
copy .env.example .env
```

Open the new `.env` and replace the placeholder with the API key from the assessment document (section 5.2). It needs three lines:

```
API_BASE_URL=https://assessments.gendac.co.za/api/orders
API_KEY=<the key from the assessment document>
PORT=3000
```

Then start it:

```bash
npm start
```

You should see "backend is running on port 3000".

### 3. Start the frontend

Leave the backend running, open a second terminal, and go back to the project folder:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser. The frontend passes anything starting with `/api` on to the backend, so the backend needs to be running first or the page won't load any orders.
