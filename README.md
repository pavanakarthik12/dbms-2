# Vidya Jyothi Hostel - Management System

A complete Hostel Management System for Vidya Jyothi Institute of Technology with React frontend, Flask backend, and SQLite database.

**Developed by IT Branch**

## 📁 Project Structure

```
hostel-management-system/
│
├─ frontend/                     # React + Tailwind
│  ├─ public/
│  ├─ src/
│  │  ├─ assets/                 # images, icons
│  │  ├─ components/             # reusable UI components
│  │  ├─ pages/                  # page screens (student/admin/etc.)
│  │  ├─ context/                # auth user context
│  │  ├─ hooks/                  # API hooks for fetching
│  │  ├─ utils/                  # API helper functions
│  │  ├─ App.jsx
│  │  ├─ index.jsx
│  ├─ tailwind.config.js
│  ├─ package.json
│
├─ backend/                      # Flask + SQLite
│  ├─ app.py                     # Flask main application
│  ├─ config.py                  # configuration, database path, JWT secret
│  ├─ requirements.txt
│  ├─ database/
│  │  ├─ hostel.db               # SQLite database file
│  │  ├─ schema.sql              # create table scripts
│  │  ├─ seed_data.py            # initial sample student/menu insertion
│  │  ├─ connection.py           # shared DB connection function
│  ├─ routes/
│  │  ├─ auth_routes.py
│  │  ├─ student_routes.py
│  │  ├─ admin_routes.py
│  │  ├─ menu_routes.py
│  │  ├─ complaint_routes.py
│  │  ├─ maintenance_routes.py
│  ├─ services/
│  │  ├─ student_service.py
│  │  ├─ admin_service.py
│  │  ├─ complaint_service.py
│  │  ├─ maintenance_service.py
│  │  ├─ menu_service.py
│
└─ README.md                     # run instructions
```

## 🚀 Setup Instructions

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. The frontend will be available at `http://localhost:3000`

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Initialize the database:
   ```bash
   python database/connection.py
   ```

5. Start the Flask server:
   ```bash
   python app.py
   ```

6. The backend API will be available at `http://localhost:5000`

## 🔧 Default Accounts

| Role    | Username | Password   |
| ------- | -------- | ---------- |
| Admin   | admin    | admin123   |
| Student | student1 | student123 |
| Student | student2 | student123 |
| Student | student3 | student123 |

## 🔄 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Student
- `GET /api/student/dashboard` - Student dashboard data
- `GET /api/student/profile` - Student profile
- `GET /api/student/roommates` - Student roommates

### Admin
- `GET /api/admin/stats` - Admin dashboard statistics
- `GET /api/admin/pending` - Pending complaints/maintenance
- `GET /api/admin/rooms/search` - Search rooms and occupants

### Menu
- `GET /api/menu` - Get weekly menu
- `GET /api/menu/today` - Get today's special
- `PUT /api/menu/today` - Update today's special (admin)

### Complaints
- `GET /api/complaints` - Get complaints
- `POST /api/complaints` - Submit new complaint
- `PUT /api/complaints/<id>` - Update complaint status (admin)
- `DELETE /api/complaints/<id>` - Delete complaint

### Maintenance
- `GET /api/maintenance` - Get maintenance requests
- `POST /api/maintenance` - Submit new maintenance request
- `PUT /api/maintenance/<id>` - Update maintenance status (admin)
- `DELETE /api/maintenance/<id>` - Delete maintenance request