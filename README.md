# Cloud Cost Monitoring Dashboard

A full-stack web application for monitoring and managing cloud infrastructure costs with real-time analytics, interactive charts, and role-based access control.

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql) ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss) ![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)

## ✨ Features

- **JWT Authentication** — Secure login/signup with token-based auth
- **Role-Based Access** — Admin and User roles with different permissions
- **Interactive Dashboard** — Area charts, bar charts, pie charts with Recharts
- **Cloud Resource CRUD** — Create, read, update, delete cloud resources
- **Service Cost Simulation** — Mock data for EC2, S3, Lambda, RDS, CloudFront
- **Advanced Filtering** — Filter by service, status, date range, and search
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Dark Glassmorphic UI** — Modern, premium dashboard design
- **Docker Support** — Single command deployment with docker-compose

## 📁 Project Structure

```
cloud-cost-dashboard/
├── docker-compose.yml
├── .env.example
├── README.md
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── .env
│   ├── prisma/
│   │   ├── schema.prisma          # Database schema
│   │   └── seed.js                # Mock data seeder
│   └── src/
│       ├── index.js               # Express entry point
│       ├── config/env.js          # Environment config
│       ├── middleware/
│       │   ├── auth.js            # JWT verification
│       │   └── rbac.js            # Role-based access
│       ├── routes/
│       │   ├── auth.routes.js
│       │   ├── resource.routes.js
│       │   └── dashboard.routes.js
│       ├── controllers/
│       │   ├── auth.controller.js
│       │   ├── resource.controller.js
│       │   └── dashboard.controller.js
│       └── utils/
│           ├── costCalculator.js
│           └── errorHandler.js
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── api/axios.js
        ├── context/AuthContext.jsx
        ├── components/
        │   ├── Layout.jsx
        │   ├── Sidebar.jsx
        │   ├── Topbar.jsx
        │   ├── StatCard.jsx
        │   ├── CostChart.jsx
        │   ├── ServiceBreakdown.jsx
        │   ├── ResourceTable.jsx
        │   ├── ResourceModal.jsx
        │   └── ProtectedRoute.jsx
        └── pages/
            ├── Login.jsx
            ├── Signup.jsx
            ├── Dashboard.jsx
            ├── Resources.jsx
            └── Settings.jsx
```

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** v18+ ([Download](https://nodejs.org/))
- **PostgreSQL** v14+ ([Download](https://www.postgresql.org/download/))
- **npm** (comes with Node.js)

### Step 1: Clone & Setup Database

```bash
# Create PostgreSQL database
psql -U postgres
CREATE DATABASE cloud_cost_db;
\q
```

### Step 2: Setup Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Setup environment (edit .env if needed)
# Default connection: postgresql://postgres:postgres@localhost:5432/cloud_cost_db

# Run database migrations
npx prisma migrate dev --name init

# Seed mock data
npm run db:seed

# Start backend server
npm run dev
```

Backend will run at: **http://localhost:5000**

### Step 3: Setup Frontend

```bash
# Open new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run at: **http://localhost:5173**

### Step 4: Login

Open **http://localhost:5173** and login with:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@cloudcost.io | admin123 |
| User | user@cloudcost.io | user123 |

## 🐳 Docker Deployment

```bash
# From project root
docker-compose up --build

# Access the app at http://localhost:3000
```

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/api/auth/signup` | Register new user | Public |
| `POST` | `/api/auth/login` | Login & get JWT | Public |
| `GET` | `/api/auth/me` | Get current user profile | Auth |

### Dashboard
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/api/dashboard/summary` | Total cost, resource counts | Auth |
| `GET` | `/api/dashboard/trends` | Monthly cost trends (12 months) | Auth |
| `GET` | `/api/dashboard/by-service` | Costs grouped by service | Auth |

### Cloud Resources
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/api/resources` | List resources (filterable) | Auth |
| `GET` | `/api/resources/:id` | Get single resource | Auth |
| `POST` | `/api/resources` | Create new resource | Auth |
| `PUT` | `/api/resources/:id` | Update resource | Auth |
| `DELETE` | `/api/resources/:id` | Delete resource | Admin |

**Query filters:** `?service=EC2&status=ACTIVE&search=web&from=2026-01-01&to=2026-03-31`

### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Server health status |

## 💰 Cost Calculation Logic

| Service | Formula |
|---------|---------|
| EC2 | `usageHours × costPerUnit` |
| RDS | `(usageHours × costPerUnit) + (storageGB × $0.115)` |
| S3 | `(storageGB × costPerUnit) + (requests × $0.0000004)` |
| Lambda | `requests × costPerUnit` |
| CloudFront | `requests × costPerUnit` |

## 🛡️ Role-Based Access

| Action | Admin | User |
|--------|-------|------|
| View dashboard | ✅ | ✅ |
| View resources | ✅ | ✅ |
| Create resources | ✅ | ✅ |
| Update resources | ✅ | ✅ |
| Delete resources | ✅ | ❌ |
| Access settings | ✅ | ✅ |

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Backend server port | `5000` |
| `DATABASE_URL` | PostgreSQL connection string | (see .env) |
| `JWT_SECRET` | Secret key for JWT signing | (required) |
| `JWT_EXPIRES_IN` | Token expiry duration | `7d` |
| `NODE_ENV` | Environment mode | `development` |

## 📄 License

MIT
