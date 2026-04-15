# AutoMarket

A vehicle listing mini dashboard built with React, Vite, and Ant Design.

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm v9+

## Setup

```bash
# 1. Clone the repo
git clone https://github.com/Zaryabk11/deal-auto-center.git
cd <your folder name>

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Vehicle listings with search, sort, and pagination |
| `/register` | Sign up form with validation |

## Scripts

```bash
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview production build
npm run lint     # run ESLint
```

## Tech Stack

| Package | Version |
|---------|---------|
| React | 19 |
| Vite | 8 |
| Ant Design | 6 |
| @ant-design/icons | 6 |
| @tanstack/react-query | 5 |
| React Router DOM | 7 |
| Axios | 1 |

## Data Source

Vehicle data is fetched from [myfakeapi.com/api/cars](https://myfakeapi.com/api/cars) — no API key required.
