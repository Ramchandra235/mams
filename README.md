# Military Asset Management System (MAMS)

## Project Overview
The Military Asset Management System (MAMS) is a sophisticated full-stack application built using the MERN stack (MongoDB, Express, React, Node.js). It provides military commanders, logistics personnel, and administrators with a secure platform to track, purchase, transfer, and assign military assets (vehicles, weapons, ammunition) across various bases. 

## Architecture Diagram (Text)
```
[ Client (React + Vite + Vanilla CSS) ]
      |
      | (REST API via Axios over HTTP)
      |
[ Server (Node.js + Express) ]
      |
      | (Mongoose ODM)
      |
[ Database (MongoDB Document Store) ]
```

## Database Schema Model
### `User`
- **name**: String
- **email**: String (Unique)
- **password**: String (Hashed)
- **role**: String (Admin, Commander, Logistics)

### `Asset`
- **assetName**: String
- **type**: String (enum: `vehicle`, `weapon`, `ammo`)
- **quantity**: Number
- **base**: String
- **assignedTo**: String (default: null)
- **createdAt**: Date

### `Purchase`
- **assetId**: ObjectId (ref `Asset`)
- **quantity**: Number
- **purchasedBy**: ObjectId (ref `User`)
- **date**: Date

### `Transfer`
- **assetId**: ObjectId (ref `Asset`)
- **fromBase**: String
- **toBase**: String
- **quantity**: Number
- **date**: Date

### `Assignment`
- **assetId**: ObjectId (ref `Asset`)
- **assignedTo**: String
- **quantity**: Number
- **type**: String (enum: `assigned`, `expended`)
- **date**: Date

## Role-Based Access Control (RBAC)
MAMS implements strict route restrictions:
- **Admin**: Full access to all endpoints and operations.
- **Logistics**: Ability to navigate to 'Purchases' and 'Transfers' pages. They can add new inventory (Purchase route) and move assets between bases (Transfer route).
- **Commander**: Ability to view inventory and navigate to the 'Assignments' page. They have clearance to assign assets to personnel or mark assets as expended in the field.

## API Endpoints List
- `POST /api/auth/login` - Authenticate user and receive JWT.
- `POST /api/auth/seed` - Seed the initial admin user.
- `GET /api/assets` - Retrieve all assets (supports `base` and `type` queries).
- `POST /api/purchases` - Record a purchase and add assets to a base. *(Logistics+)*
- `POST /api/transfers` - Move assets from one base to another. *(Logistics+)*
- `POST /api/assignments` - Assign assets to personnel or mark them as expended. *(Commander+)*

## Local Setup Instructions

### Pre-requisites
1. Node.js installed (v16+)
2. MongoDB installed locally and running on port 27017

### 1. Start the Backend
```bash
cd backend
npm install
npm run start # Server starts on http://localhost:5000
```
*Note: We included a seed endpoint to initialize an admin user.*
```bash
curl -X POST http://localhost:5000/api/auth/seed
```

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev # Vite server starts on http://localhost:5173
```

## Deployment Steps
### Backend (Render)
1. Commit your backend directory to a GitHub repository.
2. Link the repository to Render.com and create a new **Web Service**.
3. Set the Root Directory to `backend/`, Build Command to `npm install`, and Start Command to `node index.js`.
4. Add Environment Variables: `MONGO_URI` (your MongoDB Atlas connection string) and `JWT_SECRET`.

### Frontend (Netlify / Vercel)
1. Navigate to your frontend directory and run `npm run build`. This generates a `dist/` folder.
2. Drag and drop the `dist/` folder directly to Netlify Drop, or link your GitHub repo to Vercel.
3. Be sure to configure environment variables or replace your axios base URL in `api.js` with your Render backend URL before building.

## Sample Login Credentials
Once the system is seeded (`POST /api/auth/seed`), you may login with:
- **Email**: admin@mams.com
- **Password**: admin123
