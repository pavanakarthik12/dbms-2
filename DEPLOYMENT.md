# Vidya Jyothi Hostel Management System - Deployment Guide

## 🚀 Deploy to Render.com (Free Hosting)

### Prerequisites
- GitHub account
- Render.com account (free)

---

## Step 1: Push Backend to GitHub

Your backend is already pushed to: https://github.com/pavanakarthik12/backend-fro-dbms

---

## Step 2: Deploy Backend on Render

1. **Go to [Render.com](https://render.com)** and sign in
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository: `pavanakarthik12/backend-fro-dbms`
4. Configure the service:
   - **Name:** `vjit-hostel-backend` (or your choice)
   - **Environment:** `Python 3`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn wsgi:app`
   - **Plan:** `Free`
5. **Add Environment Variable:**
   - Key: `PYTHON_VERSION`
   - Value: `3.11.0`
6. Click **"Create Web Service"**
7. **Copy your backend URL** (e.g., `https://vjit-hostel-backend.onrender.com`)

---

## Step 3: Push Frontend to GitHub

```powershell
cd frontend
git init
git add .
git commit -m "Initial frontend commit"
git branch -M main
git remote add origin https://github.com/pavanakarthik12/frontend-dbms.git
git push -u origin main
```

---

## Step 4: Update Frontend API URLs

Before deploying frontend, update `.env.production`:

```
VITE_API_URL=https://vjit-hostel-backend.onrender.com/api
```

*(Replace with your actual backend URL from Step 2)*

Then commit and push:
```powershell
git add .
git commit -m "Update production API URL"
git push
```

---

## Step 5: Deploy Frontend on Render

1. Go to Render Dashboard
2. Click **"New +"** → **"Static Site"**
3. Connect repository: `pavanakarthik12/frontend-dbms`
4. Configure:
   - **Name:** `vjit-hostel-frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. Click **"Create Static Site"**
6. Your app will be live at: `https://vjit-hostel-frontend.onrender.com`

---

## ⚠️ Important Notes

### Database Limitation
- SQLite database resets on every Render deployment
- **Solution:** Migrate to PostgreSQL (Render offers free PostgreSQL)

### Free Tier Limitations
- Backend sleeps after 15 minutes of inactivity
- First request after sleep takes ~30 seconds to wake up
- 750 hours/month (sufficient for testing)

---

## 🔄 Alternative: Railway.app

Railway offers better performance with $5/month free credit:

1. Sign up at [Railway.app](https://railway.app)
2. **New Project** → **Deploy from GitHub**
3. Select your backend repo
4. Railway auto-detects Python and deploys
5. Repeat for frontend

---

## 📝 Local Testing Before Deploy

### Backend:
```powershell
cd backend
pip install -r requirements.txt
python database/init_db.py
gunicorn wsgi:app
```

### Frontend:
```powershell
cd frontend
npm install
npm run build
npm run preview
```

---

## 🔐 Default Credentials

**Admin:**
- Username: `admin`
- Password: `admin123`

**Student:**
- Username: `student1` to `student20`
- Password: `student123`

---

## 📞 Support

If deployment fails, check:
- Build logs on Render dashboard
- Environment variables are set correctly
- Backend URL in frontend .env.production is correct
- Database initialized (run init_db.py once deployed)

---

**Developed by IT Branch - VJIT**
