import sqlite3
import os

db_path = os.path.join(os.path.dirname(__file__), 'hostel.db')
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
cursor = conn.cursor()

print("=" * 100)
print("DATABASE VERIFICATION REPORT")
print("=" * 100)

# Count statistics
cursor.execute('SELECT COUNT(*) FROM students')
total_students = cursor.fetchone()[0]
print(f"\n✓ Total Students: {total_students}")

cursor.execute('SELECT COUNT(*) FROM rooms')
total_rooms = cursor.fetchone()[0]
print(f"✓ Total Rooms: {total_rooms}")

cursor.execute('SELECT COUNT(*) FROM students WHERE fee_status = "Paid"')
paid = cursor.fetchone()[0]
print(f"✓ Fee Paid: {paid}")

cursor.execute('SELECT COUNT(*) FROM students WHERE fee_status = "Not Paid"')
unpaid = cursor.fetchone()[0]
print(f"✓ Fee Not Paid: {unpaid}")

# Students per room
print("\n" + "=" * 100)
print("ROOM OCCUPANCY")
print("=" * 100)
cursor.execute('SELECT room_number, COUNT(*) as count FROM students GROUP BY room_number ORDER BY room_number')
for row in cursor.fetchall():
    print(f"Room {row['room_number']:3}: {row['count']} student(s)")

# All students
print("\n" + "=" * 100)
print("ALL STUDENTS")
print("=" * 100)
print(f"{'Name':<20} | {'Year':<4} | {'Branch':<12} | {'Class':<5} | {'Fee Status':<10} | {'Room':<5}")
print("-" * 100)

cursor.execute('SELECT name, year, branch, class_section, fee_status, room_number FROM students ORDER BY room_number, name')
for row in cursor.fetchall():
    print(f"{row['name']:<20} | {row['year']:<4} | {row['branch']:<12} | {row['class_section']:<5} | {row['fee_status']:<10} | {row['room_number']:<5}")

# Roommates verification
print("\n" + "=" * 100)
print("ROOMMATES VERIFICATION (Rooms with 2+ students)")
print("=" * 100)
cursor.execute('''
    SELECT room_number, GROUP_CONCAT(name, ', ') as roommates, COUNT(*) as count 
    FROM students 
    GROUP BY room_number 
    HAVING count > 1
    ORDER BY room_number
''')
for row in cursor.fetchall():
    print(f"Room {row['room_number']}: {row['count']} students - {row['roommates']}")

conn.close()
print("\n" + "=" * 100)
print("VERIFICATION COMPLETE!")
print("=" * 100)
