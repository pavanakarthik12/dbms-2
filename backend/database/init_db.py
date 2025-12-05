import sqlite3
import os
from datetime import datetime, timedelta

# Get the directory of the current script
current_dir = os.path.dirname(os.path.abspath(__file__))
db_path = os.path.join(current_dir, 'hostel.db')

# Connect to the database
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
cursor = conn.cursor()

# Create tables
with open(os.path.join(current_dir, 'schema.sql'), 'r') as f:
    schema = f.read()
    cursor.executescript(schema)

# Insert sample users (admin + students)
users = [
    ('admin', 'admin123', 'admin'),
    ('student1', 'student123', 'student'),
    ('student2', 'student123', 'student'),
    ('student3', 'student123', 'student'),
    ('student4', 'student123', 'student'),
    ('student5', 'student123', 'student'),
    ('student6', 'student123', 'student'),
    ('student7', 'student123', 'student'),
    ('student8', 'student123', 'student'),
    ('student9', 'student123', 'student'),
    ('student10', 'student123', 'student'),
    ('student11', 'student123', 'student'),
    ('student12', 'student123', 'student'),
    ('student13', 'student123', 'student'),
    ('student14', 'student123', 'student'),
    ('student15', 'student123', 'student'),
    ('student16', 'student123', 'student'),
    ('student17', 'student123', 'student'),
    ('student18', 'student123', 'student'),
    ('student19', 'student123', 'student'),
    ('student20', 'student123', 'student')
]

for user in users:
    cursor.execute("INSERT OR IGNORE INTO users (username, password, role) VALUES (?, ?, ?)", user)

# Insert sample students - expanded dataset with roommates
students = [
    # Room 101 - 3 students (CSE)
    (2, 'Rahul Sharma', '2nd', 'CSE', 'A', 'Paid', '101'),
    (3, 'John Doe', '2nd', 'CSE', 'A', 'Paid', '101'),
    (4, 'Amit Kumar', '2nd', 'CSE', 'B', 'Paid', '101'),
    
    # Room 102 - 3 students (IT)
    (5, 'Arjun Reddy', '1st', 'IT', 'B', 'Not Paid', '102'),
    (6, 'Rohan Gupta', '1st', 'IT', 'B', 'Paid', '102'),
    (7, 'Karthik Rao', '1st', 'IT', 'A', 'Paid', '102'),
    
    # Room 103 - 2 students (Mixed)
    (8, 'Keerthana', '2nd', 'CSE', 'A', 'Not Paid', '103'),
    (9, 'Vishal', '3rd', 'Mechanical', 'C', 'Paid', '103'),
    
    # Room 104 - 3 students (ECE/EEE)
    (10, 'Sanjana', '2nd', 'ECE', 'B', 'Paid', '104'),
    (11, 'Lalith', '2nd', 'EEE', 'B', 'Paid', '104'),
    (12, 'Divya', '2nd', 'ECE', 'A', 'Paid', '104'),
    
    # Room 105 - 2 students (Mixed)
    (13, 'Harish', '4th', 'CSE', 'A', 'Paid', '105'),
    (14, 'Abhinav', '1st', 'Civil', 'D', 'Not Paid', '105'),
    
    # Room 201 - 3 students (ECE)
    (15, 'Sneha', '3rd', 'ECE', 'A', 'Paid', '201'),
    (16, 'Preethi', '3rd', 'ECE', 'B', 'Paid', '201'),
    (17, 'Naveen', '3rd', 'ECE', 'A', 'Not Paid', '201'),
    
    # Room 301 - 2 students (Civil)
    (18, 'Priya Singh', '4th', 'Civil', 'C', 'Paid', '301'),
    (19, 'Rajesh', '4th', 'Civil', 'C', 'Paid', '301'),
    
    # Room 202 - 1 student
    (20, 'Aishwarya', '1st', 'IT', 'A', 'Not Paid', '202'),
    
    # Room 203 - 3 students (Mechanical)
    (21, 'Venkat', '3rd', 'Mechanical', 'B', 'Paid', '203')
]

for student in students:
    cursor.execute("INSERT OR IGNORE INTO students (user_id, name, year, branch, class_section, fee_status, room_number) VALUES (?, ?, ?, ?, ?, ?, ?)", student)

# Insert sample rooms - expanded list
rooms = [
    '101', '102', '103', '104', '105',  # First floor
    '201', '202', '203', '204', '205',  # Second floor
    '301', '302', '303', '304', '305'   # Third floor
]
for room in rooms:
    cursor.execute("INSERT OR IGNORE INTO rooms (room_number) VALUES (?)", (room,))

# Insert sample complaints - expanded with new students
complaints = [
    (1, 'No hot water', 'Hot water not available in the bathroom', 'Pending'),
    (1, 'Broken window', 'Window in room 101 is broken', 'Resolved'),
    (2, 'Internet issue', 'WiFi not working in room 101', 'Pending'),
    (3, 'AC not working', 'Air conditioner making strange noise', 'In-Progress'),
    (4, 'Broken chair', 'Study chair is broken', 'Pending'),
    (5, 'Leaking tap', 'Bathroom tap is leaking continuously', 'Pending'),
    (6, 'Door lock issue', 'Room door lock not working properly', 'In-Progress'),
    (7, 'Fan noise', 'Ceiling fan making loud noise', 'Pending'),
    (8, 'Dirty washroom', 'Washroom not cleaned properly', 'Resolved'),
    (9, 'Broken bed', 'Bed frame is broken', 'Pending'),
    (10, 'Power socket issue', 'Power socket sparking', 'In-Progress'),
    (11, 'Mosquito problem', 'Too many mosquitoes in the room', 'Pending'),
    (12, 'Water shortage', 'Water supply is inconsistent', 'Pending'),
    (13, 'Noisy neighbors', 'Noise disturbance from adjacent room', 'Resolved'),
    (14, 'Broken cupboard', 'Cupboard door broken', 'Pending')
]

for complaint in complaints:
    cursor.execute("INSERT OR IGNORE INTO complaints (student_id, title, description, status) VALUES (?, ?, ?, ?)", complaint)

# Insert sample maintenance requests - expanded
maintenance_requests = [
    (1, 'Electrical', 'Light not working in room', 'Medium', 'Pending'),
    (1, 'Plumbing', 'Water leakage from washbasin', 'High', 'In-Progress'),
    (2, 'Furniture', 'Table leg is broken', 'Low', 'Completed'),
    (3, 'Electrical', 'Socket not working', 'Medium', 'Pending'),
    (4, 'AC/Heating', 'AC not cooling properly', 'High', 'In-Progress'),
    (5, 'Plumbing', 'Toilet flush not working', 'High', 'Pending'),
    (6, 'Furniture', 'Chair needs repair', 'Low', 'Completed'),
    (7, 'Electrical', 'Tube light flickering', 'Medium', 'Pending'),
    (8, 'AC/Heating', 'Heater not working', 'High', 'In-Progress'),
    (9, 'Furniture', 'Bed squeaking', 'Low', 'Pending'),
    (10, 'Plumbing', 'Shower head broken', 'Medium', 'Pending'),
    (11, 'Electrical', 'Switch board loose', 'Medium', 'In-Progress'),
    (12, 'AC/Heating', 'AC remote not working', 'Low', 'Completed'),
    (13, 'Furniture', 'Desk drawer stuck', 'Low', 'Pending'),
    (14, 'Plumbing', 'Drain clogged', 'High', 'Pending'),
    (15, 'Electrical', 'Fan regulator not working', 'Medium', 'In-Progress')
]

for request in maintenance_requests:
    cursor.execute("INSERT OR IGNORE INTO maintenance (student_id, type, description, urgency, status) VALUES (?, ?, ?, ?, ?)", request)

# Insert sample menu data
menu_items = [
    ('Monday', 'Aloo Paratha, Curd, Tea', 'Rice, Dal, Paneer Butter Masala, Roti, Salad', 'Biscuits, Tea', 'Chapati, Mix Veg, Rice, Dal, Dessert'),
    ('Tuesday', 'Poha, Jalebi, Tea', 'Rice, Dal, Chicken Curry, Roti, Salad', 'Sandwich, Tea', 'Chapati, Palak Paneer, Rice, Dal, Dessert'),
    ('Wednesday', 'Idli, Sambhar, Chutney, Tea', 'Rice, Dal, Egg Curry, Roti, Salad', 'Vada Pav, Tea', 'Chapati, Rajma, Rice, Dal, Dessert'),
    ('Thursday', 'Upma, Coconut Chutney, Tea', 'Rice, Dal, Fish Curry, Roti, Salad', 'Samosa, Tea', 'Chapati, Kadhi, Rice, Dal, Dessert'),
    ('Friday', 'Dosa, Sambhar, Chutney, Tea', 'Rice, Dal, Mutton Curry, Roti, Salad', 'Puff, Tea', 'Chapati, Malai Kofta, Rice, Dal, Dessert'),
    ('Saturday', 'Poori, Bhaji, Tea', 'Rice, Dal, Chicken Biryani, Raita', 'Momos, Tea', 'Chapati, Dal Fry, Rice, Dessert'),
    ('Sunday', 'Chole Bhature, Tea', 'Rice, Dal, Paneer Tikka Masala, Roti, Salad', 'Pakoda, Tea', 'Chapati, Shahi Paneer, Rice, Dal, Dessert')
]

for item in menu_items:
    cursor.execute("INSERT OR IGNORE INTO mess_menu (day, breakfast, lunch, snacks, dinner) VALUES (?, ?, ?, ?, ?)", item)

# Insert today's special
cursor.execute("INSERT OR IGNORE INTO todays_special (id, dish_name) VALUES (?, ?)", (1, 'Chicken Biryani'))

# Insert sample inventory data
inventory_items = [
    ('Bed', 'Furniture', 45, 'All Rooms', 'In Use'),
    ('Study Table', 'Furniture', 45, 'All Rooms', 'In Use'),
    ('Chair', 'Furniture', 90, 'All Rooms', 'In Use'),
    ('Wardrobe', 'Furniture', 45, 'All Rooms', 'In Use'),
    ('Water Cooler', 'Electronics', 3, 'Each Floor', 'Available'),
    ('Washing Machine', 'Electronics', 2, 'Laundry Room', 'Available'),
    ('Microwave', 'Kitchen', 1, 'Common Kitchen', 'In Use'),
    ('Refrigerator', 'Kitchen', 2, 'Common Kitchen', 'Available'),
    ('Gas Stove', 'Kitchen', 4, 'Common Kitchen', 'Available'),
    ('Vacuum Cleaner', 'Cleaning', 3, 'Storage Room', 'Available'),
    ('Mop', 'Cleaning', 15, 'Each Floor', 'Available'),
    ('Broom', 'Cleaning', 15, 'Each Floor', 'Available'),
    ('Cricket Bat', 'Sports', 5, 'Sports Room', 'Available'),
    ('Football', 'Sports', 3, 'Sports Room', 'Available'),
    ('Badminton Racket', 'Sports', 8, 'Sports Room', 'Available'),
    ('Fire Extinguisher', 'Maintenance', 6, 'Each Floor', 'Available'),
    ('Toolbox', 'Maintenance', 2, 'Maintenance Room', 'Available'),
    ('LED TV', 'Electronics', 1, 'Common Room', 'In Use'),
    ('WiFi Router', 'Electronics', 3, 'Each Floor', 'In Use'),
    ('Water Dispenser', 'Electronics', 5, 'Common Areas', 'Available')
]

for item in inventory_items:
    cursor.execute("INSERT OR IGNORE INTO inventory (name, category, quantity, location, status) VALUES (?, ?, ?, ?, ?)", item)

# Insert sample visitor data
visitors = [
    ('Rajesh Kumar', '9876543210', 2, 'Family Visit', '2024-12-03 10:00:00', '2024-12-03 14:00:00'),
    ('Priya Sharma', '9876543211', 3, 'Friend Visit', '2024-12-03 15:30:00', '2024-12-03 18:00:00'),
    ('Amit Patel', '9876543212', 5, 'Parent Visit', '2024-12-04 09:00:00', None),
    ('Sneha Reddy', '9876543213', 7, 'Sibling Visit', '2024-12-04 11:00:00', None),
    ('Vikram Singh', '9876543214', 10, 'Family Visit', '2024-12-02 10:00:00', '2024-12-02 16:00:00')
]

for visitor in visitors:
    cursor.execute("INSERT OR IGNORE INTO visitors (visitor_name, visitor_phone, student_id, purpose, entry_time, exit_time) VALUES (?, ?, ?, ?, ?, ?)", visitor)

# Commit changes and close connection
conn.commit()
conn.close()

print("Database initialized successfully with comprehensive sample data!")