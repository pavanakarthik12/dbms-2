import requests
import json

print("=" * 100)
print("API ENDPOINTS TEST")
print("=" * 100)

base_url = "http://localhost:5000/api"

# Test 1: Admin Stats
print("\n1. Testing /api/admin/stats")
try:
    response = requests.get(f"{base_url}/admin/stats")
    if response.status_code == 200:
        data = response.json()
        print(f"   ✓ Total Students: {data['total_students']}")
        print(f"   ✓ Paid Students: {data['paid_students']}")
        print(f"   ✓ Unpaid Students: {data['unpaid_students']}")
        print(f"   ✓ Pending Complaints: {data['pending_complaints']}")
        print(f"   ✓ Pending Maintenance: {data['pending_maintenance']}")
    else:
        print(f"   ✗ Error: {response.status_code}")
except Exception as e:
    print(f"   ✗ Error: {e}")

# Test 2: Room Search - Room 101
print("\n2. Testing /api/admin/rooms/101")
try:
    response = requests.get(f"{base_url}/admin/rooms/101")
    if response.status_code == 200:
        students = response.json()
        print(f"   ✓ Found {len(students)} students in Room 101:")
        for student in students:
            print(f"      - {student['name']} ({student['year']} {student['branch']})")
    else:
        print(f"   ✗ Error: {response.status_code}")
except Exception as e:
    print(f"   ✗ Error: {e}")

# Test 3: Room Search - Room 102 (4 students)
print("\n3. Testing /api/admin/rooms/102")
try:
    response = requests.get(f"{base_url}/admin/rooms/102")
    if response.status_code == 200:
        students = response.json()
        print(f"   ✓ Found {len(students)} students in Room 102:")
        for student in students:
            print(f"      - {student['name']} ({student['year']} {student['branch']}) - {student['fee_status']}")
    else:
        print(f"   ✗ Error: {response.status_code}")
except Exception as e:
    print(f"   ✗ Error: {e}")

# Test 4: Room Search - Room 104 (3 students)
print("\n4. Testing /api/admin/rooms/104")
try:
    response = requests.get(f"{base_url}/admin/rooms/104")
    if response.status_code == 200:
        students = response.json()
        print(f"   ✓ Found {len(students)} students in Room 104:")
        for student in students:
            print(f"      - {student['name']} ({student['year']} {student['branch']})")
    else:
        print(f"   ✗ Error: {response.status_code}")
except Exception as e:
    print(f"   ✗ Error: {e}")

# Test 5: Student Profile - user_id 2 (Rahul Sharma -> John Doe based on actual data)
print("\n5. Testing /api/student/profile/2")
try:
    response = requests.get(f"{base_url}/student/profile/2")
    if response.status_code == 200:
        student = response.json()
        print(f"   ✓ Name: {student['name']}")
        print(f"   ✓ Room: {student['room_number']}")
        print(f"   ✓ Year: {student['year']}")
        print(f"   ✓ Branch: {student['branch']}")
        print(f"   ✓ Fee Status: {student['fee_status']}")
    else:
        print(f"   ✗ Error: {response.status_code}")
except Exception as e:
    print(f"   ✗ Error: {e}")

# Test 6: Roommates for Room 101
print("\n6. Testing /api/student/roommates/101")
try:
    response = requests.get(f"{base_url}/student/roommates/101")
    if response.status_code == 200:
        roommates = response.json()
        print(f"   ✓ Found {len(roommates)} total people in Room 101:")
        for roommate in roommates:
            print(f"      - {roommate['name']} ({roommate['year']} {roommate['branch']})")
    else:
        print(f"   ✗ Error: {response.status_code}")
except Exception as e:
    print(f"   ✗ Error: {e}")

# Test 7: Menu
print("\n7. Testing /api/menu")
try:
    response = requests.get(f"{base_url}/menu")
    if response.status_code == 200:
        menu = response.json()
        print(f"   ✓ Menu loaded for {len(menu)} days")
        print(f"   ✓ Monday Breakfast: {menu['Monday']['breakfast'][:50]}...")
    else:
        print(f"   ✗ Error: {response.status_code}")
except Exception as e:
    print(f"   ✗ Error: {e}")

print("\n" + "=" * 100)
print("API TEST COMPLETE!")
print("=" * 100)
