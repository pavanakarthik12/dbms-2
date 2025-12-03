import sqlite3
import os
from config import Config

def get_db_connection():
    """Create a database connection to the SQLite database"""
    conn = sqlite3.connect(Config.DATABASE_PATH)
    conn.row_factory = sqlite3.Row  # This allows us to access columns by name
    return conn

def init_db():
    """Initialize the database with tables"""
    # Create database directory if it doesn't exist
    db_dir = os.path.dirname(Config.DATABASE_PATH)
    if not os.path.exists(db_dir):
        os.makedirs(db_dir)
    
    # Connect to database
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Read and execute schema
    schema_path = os.path.join(os.path.dirname(__file__), 'schema.sql')
    with open(schema_path, 'r') as f:
        schema = f.read()
    
    # Split and execute each statement
    statements = schema.split(';')
    for statement in statements:
        statement = statement.strip()
        if statement:
            try:
                cursor.execute(statement)
            except sqlite3.Error as e:
                print(f"Error executing statement: {e}")
                print(f"Statement: {statement}")
    
    conn.commit()
    conn.close()
    print("Database initialized successfully")

def seed_database():
    """Seed the database with initial data"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Check if data already exists
    cursor.execute("SELECT COUNT(*) FROM users")
    user_count = cursor.fetchone()[0]
    
    if user_count == 0:
        # Insert default admin user
        cursor.execute(
            "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
            ("admin", "admin123", "admin")
        )
        admin_user_id = cursor.lastrowid
        
        # Insert default student users
        students_data = [
            ("student1", "student123", "student", "Rahul Sharma", "2nd", "CSE", "A", "Paid", "101"),
            ("student2", "student123", "student", "Arjun Reddy", "1st", "IT", "B", "Not Paid", "102"),
            ("student3", "student123", "student", "Sneha Kumar", "3rd", "ECE", "A", "Paid", "201"),
            ("student4", "student123", "student", "Priya Singh", "4th", "Civil", "C", "Paid", "301"),
            ("student5", "student123", "student", "Raju Patel", "2nd", "Mechanical", "A", "Not Paid", "305"),
            ("student6", "student123", "student", "Anjali Desai", "1st", "CSE", "B", "Paid", "102"),
            ("student7", "student123", "student", "Vikram Rao", "3rd", "IT", "A", "Paid", "201"),
            ("student8", "student123", "student", "Kavya Nair", "2nd", "ECE", "C", "Not Paid", "101"),
            ("student9", "student123", "student", "Amit Verma", "4th", "Mechanical", "B", "Paid", "305"),
            ("student10", "student123", "student", "Neha Gupta", "1st", "Civil", "A", "Paid", "301")
        ]
        
        for student in students_data:
            # Insert user
            cursor.execute(
                "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
                (student[0], student[1], student[2])
            )
            user_id = cursor.lastrowid
            
            # Insert student
            cursor.execute(
                "INSERT INTO students (user_id, name, year, branch, class_section, fee_status, room_number) VALUES (?, ?, ?, ?, ?, ?, ?)",
                (user_id, student[3], student[4], student[5], student[6], student[7], student[8])
            )
        
        # Insert sample rooms
        rooms_data = [
            ("101", 3, 2, "Occupied"),
            ("102", 3, 2, "Occupied"),
            ("201", 3, 2, "Occupied"),
            ("301", 3, 2, "Occupied"),
            ("305", 3, 2, "Occupied")
        ]
        
        for room in rooms_data:
            cursor.execute(
                "INSERT INTO rooms (room_number, capacity, occupied, status) VALUES (?, ?, ?, ?)",
                room
            )
        
        # Insert sample menu
        menu_data = [
            ("Monday", "Idly + Sambar", "Veg Meals", "Samosa", "Chicken Biryani"),
            ("Tuesday", "Dosa + Chutney", "Paneer Rice", "Banana", "Chapati + Curry"),
            ("Wednesday", "Poori + Aloo", "Dal Rice", "Tea + Biscuits", "Veg Biryani"),
            ("Thursday", "Pongal + Vada", "Chicken Curry Meals", "Sandwich", "Fried Rice"),
            ("Friday", "Upma", "Veg Meals", "Cutlet", "Paratha + Paneer"),
            ("Saturday", "Masala Dosa", "Egg Curry Meals", "Noodles", "Mutton Biryani"),
            ("Sunday", "Idly + Dosa Combo", "Special Thali", "Pastry", "Chef's Special")
        ]
        
        for day in menu_data:
            cursor.execute(
                "INSERT INTO mess_menu (day, breakfast, lunch, snacks, dinner) VALUES (?, ?, ?, ?, ?)",
                day
            )
        
        # Insert today's special
        cursor.execute(
            "INSERT OR REPLACE INTO todays_special (id, dish_name) VALUES (?, ?)",
            (1, "Chicken Biryani")
        )
        
        conn.commit()
        print("Database seeded successfully")
    else:
        print("Database already seeded, skipping...")
    
    conn.close()

if __name__ == "__main__":
    init_db()
    seed_database()