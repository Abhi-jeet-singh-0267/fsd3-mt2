# Campus Facility Complaint Management System

Full Stack Development MT2 practical project.

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas

## Setup

### 1. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set `MONGO_URI`.
```bash
npm run dev
```
Backend runs at `http://localhost:5000`.

### 2. Frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at the URL printed by Vite (normally `http://localhost:5173`).

The frontend uses `VITE_API_URL` from `frontend/.env`; its default is `http://localhost:5000/api`.

## API endpoints
- `POST /api/complaints` – create complaint
- `GET /api/complaints` – list complaints; optional `rollNumber`, `category`, `status` query filters
- `GET /api/complaints/:id` – complaint details
- `PUT /api/complaints/:id` – update complaint fields/status
- `DELETE /api/complaints/:id` – delete complaint
- `GET /api/dashboard` – complaint counts

## Notes
- Database: `CampusComplaintDB`
- Collection: `complaints`
- New complaints default to `Pending`.
- Do not commit `.env`, database credentials, or `node_modules`.
- Add your own name and roll number in the footer in `frontend/src/App.jsx` before submission.
## Render Depyloment link
- https://fsd3-mt2-8ee8.onrender.com/