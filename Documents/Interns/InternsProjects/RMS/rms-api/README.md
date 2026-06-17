# RMS API (Express + MongoDB)

Node.js REST API for the Restaurant Management System.

## Stack

- Node.js + Express.js
- MongoDB + Mongoose
- JWT + bcrypt (admin auth)
- Multer (food image uploads)

## Setup

1. Install [MongoDB](https://www.mongodb.com/try/download/community) and ensure it is running locally.
2. Install dependencies:

```bash
cd rms-api
npm install
```

3. Copy environment variables (already provided as `.env.example`):

```bash
copy .env.example .env
```

4. Optional: seed sample menu items:

```bash
npm run seed
```

5. Start the server:

```bash
npm run dev
```

API base URL: `http://localhost:5000/api`

## Connect React frontend

In `restaurantapp`, the API client points to `http://localhost:5000/api` by default. Override with:

```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_UPLOADS_URL=http://localhost:5000/uploads
```

## Main endpoints (updated)

The API paths were simplified to remove legacy `.php` suffixes. See `openapi.yaml` and `postman_collection.json` at the repo root for a machine-readable spec and importable Postman collection.

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/admin_register` | Register admin |
| POST | `/api/login` | Admin login (returns JWT) |
| GET | `/api/food_menu` | List menu |
| POST | `/api/food_menu` | Add menu item (auth + image) |
| POST | `/api/create_order` | Place order |
| GET | `/api/get_orders` | List orders |
| POST | `/api/create_feedback` | Submit feedback (public) |
| POST | `/api/feedback` | Create feedback (auth) |
| POST | `/api/complaint` | Submit complaint (public) |
| GET | `/api/get_feedback` | List feedback |
| GET | `/api/get_complaints` | List complaints |
| GET | `/api/get_payments` | List payments |
| POST | `/api/create_payment` | Record payment |
| GET | `/api/employees` | List employees (auth) |

Files added:

- `openapi.yaml` — OpenAPI 3.0 spec for the API.
- `postman_collection.json` — Minimal Postman collection for quick testing (import into Postman and set `baseUrl` variable).

To import Postman collection: open Postman -> Import -> choose `postman_collection.json`.

To view the OpenAPI file, you can use an editor or tools like Swagger UI.
