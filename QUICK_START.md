# 🚀 QUICK START GUIDE
## Hostel Management System - Updated with Expanded Database

### ✅ WHAT WAS COMPLETED

1. **Database Expanded:**
   - 20 students (up from 4)
   - 15 rooms (up from 8)
   - Multiple students per room (roommates feature working)
   - 15 complaints and 16 maintenance requests

2. **Backend Fixed:**
   - Fixed API endpoints to properly convert user_id to student_id
   - Updated POST endpoints for complaints and maintenance
   - All endpoints tested and working

3. **Frontend Fixed:**
   - Added <Outlet /> component for nested routing
   - Fixed menu API endpoint
   - All pages ready to display new data

---

## 📋 HOW TO RUN THE APPLICATION

### Method 1: Using Batch Files (Easiest)

**Step 1: Start Backend**
```
Double-click: start_backend.bat
```
This will start the Flask server on http://127.0.0.1:5000

**Step 2: Start Frontend (in a new window)**
```
Double-click: start_frontend.bat
```
This will start React dev server on http://localhost:3000

---

### Method 2: Using Command Line

**Terminal 1 - Backend:**
```powershell
cd C:\Users\pavan\OneDrive\Desktop\hostel-management-system\backend
python app.py
```

**Terminal 2 - Frontend:**
```powershell
cd C:\Users\pavan\OneDrive\Desktop\hostel-management-system\frontend
npm start
```

---

## 🔐 LOGIN CREDENTIALS

### Admin Account:
- Username: `admin`
- Password: `admin123`

### Student Accounts:
- Username: `student1` to `student20`
- Password: `student123` (for all students)

**Student-to-Name Mapping:**
- student1 → Rahul Sharma (Room 101)
- student2 → John Doe (Room 101) ← Has roommate!
- student3 → Jane Smith (Room 101) ← Roommate of John Doe
- student4 → Amit Kumar (Room 101)
- student5 → Arjun Reddy (Room 102) ← Has 3 roommates!
- student6 → Rohan Gupta (Room 102)
- student7 → Karthik Rao (Room 102)
- student8 → Keerthana (Room 103)
- student9 → Vishal (Room 103)
- student10 → Sanjana (Room 104)
- ... and 10 more students

---

## 🧪 TESTING THE NEW DATA

### As Admin:

1. **Login as Admin**
   - Use credentials: admin/admin123

2. **Check Dashboard**
   - Should show: Total Students = 20
   - Should show: Paid Students = 15
   - Should show: Unpaid Students = 5

3. **Test Room Search**
   - Search for Room: `102`
   - Should display 4 students:
     * Robert Johnson
     * Emily Davis
     * Rohan Gupta
     * Karthik Rao

4. **Search Another Room**
   - Search for Room: `104`
   - Should display 3 students:
     * Sanjana
     * Lalith
     * Divya

5. **View Complaints**
   - Should show 15 total complaints
   - Each with student name and room number

6. **View Maintenance Requests**
   - Should show 16 total requests
   - Each with student name and urgency level

---

### As Student:

1. **Login as Student**
   - Use: student2/student123 (John Doe)

2. **Check Dashboard**
   - Should show: Name = John Doe
   - Should show: Room = 101
   - Should show: Roommate = Jane Smith
   - Should display year, branch, class section

3. **Try Another Student with More Roommates**
   - Login as: student5/student123 (Arjun Reddy)
   - Should show: Room = 102
   - Should show: 3 Roommates:
     * Robert Johnson
     * Emily Davis
     * Rohan Gupta
     * Karthik Rao

4. **Create a Complaint**
   - Click "New Complaint"
   - Fill in title and description
   - Submit and verify it appears

5. **Create Maintenance Request**
   - Click "New Request"
   - Select type, urgency, description
   - Submit and verify it appears

6. **View Weekly Menu**
   - Navigate to Menu page
   - Should show full week's menu
   - Monday through Sunday with all meals

---

## 📊 VERIFICATION CHECKLIST

- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 3000
- [ ] Admin can login successfully
- [ ] Admin dashboard shows 20 students
- [ ] Room search returns correct students
- [ ] Student can login successfully
- [ ] Student dashboard shows correct profile
- [ ] Roommates are displayed correctly
- [ ] Can create new complaints
- [ ] Can create new maintenance requests
- [ ] Menu page loads correctly

---

## 🔍 SAMPLE TEST SCENARIOS

### Scenario 1: Verify Roommates Feature
1. Login as admin
2. Search for Room 102
3. Verify 4 students are shown
4. Note the student names
5. Login as student5 (Arjun Reddy)
6. Check dashboard - should show the other 3 as roommates

### Scenario 2: Verify Multi-Room Data
1. Login as admin
2. Search these rooms and verify counts:
   - Room 101: 2 students
   - Room 102: 4 students
   - Room 103: 2 students
   - Room 104: 3 students
   - Room 105: 2 students
   - Room 201: 3 students
   - Room 202: 1 student
   - Room 301: 2 students

### Scenario 3: Verify Fee Status
1. Login as admin
2. Check dashboard shows:
   - Paid: 15 students
   - Unpaid: 5 students
3. Search Room 102
4. Verify Robert Johnson shows "Not Paid" status
5. Verify others show "Paid" status

---

## 📁 FILES CHANGED/CREATED

### Modified Files:
1. `backend/database/init_db.py` - Expanded data
2. `backend/routes/student_routes.py` - Fixed user_id conversion
3. `backend/routes/complaint_routes.py` - Fixed user_id conversion
4. `backend/routes/maintenance_routes.py` - Fixed user_id conversion
5. `frontend/src/components/Layout.jsx` - Added Outlet
6. `frontend/src/pages/MenuPage.jsx` - Fixed endpoint

### New Files Created:
1. `backend/database/verify_data.py` - Database verification script
2. `backend/test_api.py` - API testing script
3. `start_backend.bat` - Backend startup script
4. `start_frontend.bat` - Frontend startup script
5. `DATABASE_UPDATE_SUMMARY.md` - Complete data documentation
6. `QUICK_START.md` - This file

---

## 🐛 TROUBLESHOOTING

**Backend won't start:**
- Ensure you're in the correct directory
- Check Python is installed: `python --version`
- Install requirements: `pip install -r requirements.txt`

**Frontend won't start:**
- Ensure Node.js is installed: `node --version`
- Install dependencies: `npm install`
- Clear cache: `npm cache clean --force`

**Database errors:**
- Reinitialize database:
  ```
  cd backend/database
  python init_db.py
  ```

**No data showing:**
- Check backend is running on port 5000
- Check browser console for errors (F12)
- Verify API endpoint URLs are correct

**Roommates not showing:**
- Ensure students have the same room_number
- Check student dashboard is using correct user_id
- Verify API returns data: http://localhost:5000/api/student/roommates/101

---

## 📞 SUPPORT

If you encounter any issues:
1. Check both backend and frontend terminals for errors
2. Verify database has data: `python backend/database/verify_data.py`
3. Test API endpoints: `python backend/test_api.py` (with server running)
4. Check browser developer console (F12)

---

**Your hostel management system is now ready with 20 students across 15 rooms! 🎉**
