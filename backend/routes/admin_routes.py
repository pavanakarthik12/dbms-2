from flask import Blueprint, request, jsonify
import sqlite3
from database.connection import get_db_connection

admin_bp = Blueprint('admin', __name__)

@admin_bp.route('/stats', methods=['GET'])
def admin_stats():
    # Get admin dashboard statistics
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Get total students
        cursor.execute("SELECT COUNT(*) as total FROM students")
        total_students = cursor.fetchone()['total']
        
        # Get paid students
        cursor.execute("SELECT COUNT(*) as paid FROM students WHERE fee_status = 'Paid'")
        paid_students = cursor.fetchone()['paid']
        
        # Get unpaid students
        cursor.execute("SELECT COUNT(*) as unpaid FROM students WHERE fee_status = 'Not Paid'")
        unpaid_students = cursor.fetchone()['unpaid']
        
        # Get pending complaints
        cursor.execute("SELECT COUNT(*) as pending FROM complaints WHERE status = 'Pending'")
        pending_complaints = cursor.fetchone()['pending']
        
        # Get pending maintenance requests
        cursor.execute("SELECT COUNT(*) as pending FROM maintenance WHERE status = 'Pending'")
        pending_maintenance = cursor.fetchone()['pending']
        
        stats = {
            'total_students': total_students,
            'paid_students': paid_students,
            'unpaid_students': unpaid_students,
            'pending_complaints': pending_complaints,
            'pending_maintenance': pending_maintenance
        }
        
        return jsonify(stats), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@admin_bp.route('/pending', methods=['GET'])
def admin_pending():
    # Get pending complaints and maintenance requests
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Get pending complaints
        cursor.execute("""
            SELECT c.*, s.name, s.room_number 
            FROM complaints c 
            JOIN students s ON c.student_id = s.id
            WHERE c.status = 'Pending'
            ORDER BY c.id DESC
        """)
        complaints = cursor.fetchall()
        
        pending_complaints = []
        for complaint in complaints:
            pending_complaints.append({
                'id': complaint['id'],
                'student_id': complaint['student_id'],
                'student_name': complaint['name'],
                'room_number': complaint['room_number'],
                'title': complaint['title'],
                'description': complaint['description'],
                'status': complaint['status'],
                'date': complaint['date']
            })
        
        # Get pending maintenance requests
        cursor.execute("""
            SELECT m.*, s.name, s.room_number 
            FROM maintenance m 
            JOIN students s ON m.student_id = s.id
            WHERE m.status = 'Pending'
            ORDER BY m.id DESC
        """)
        maintenance = cursor.fetchall()
        
        pending_maintenance = []
        for req in maintenance:
            pending_maintenance.append({
                'id': req['id'],
                'student_id': req['student_id'],
                'student_name': req['name'],
                'room_number': req['room_number'],
                'type': req['type'],
                'description': req['description'],
                'urgency': req['urgency'],
                'status': req['status'],
                'date': req['date']
            })
        
        result = {
            'pending_complaints': pending_complaints,
            'pending_maintenance': pending_maintenance
        }
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@admin_bp.route('/rooms/<room_number>', methods=['GET'])
def room_search(room_number):
    # Search for students in a specific room
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute(
            "SELECT * FROM students WHERE room_number = ?",
            (room_number,)
        )
        students = cursor.fetchall()
        
        result = []
        for student in students:
            result.append({
                'id': student['id'],
                'name': student['name'],
                'year': student['year'],
                'branch': student['branch'],
                'class_section': student['class_section'],
                'fee_status': student['fee_status'],
                'room_number': student['room_number']
            })
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@admin_bp.route('/menu/week', methods=['GET'])
def get_weekly_menu():
    # Get weekly menu
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("SELECT * FROM mess_menu")
        menu_items = cursor.fetchall()
        
        # Convert to dictionary format
        menu = {}
        for item in menu_items:
            menu[item['day']] = {
                'breakfast': item['breakfast'],
                'lunch': item['lunch'],
                'snacks': item['snacks'],
                'dinner': item['dinner']
            }
        
        return jsonify(menu), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@admin_bp.route('/menu/update', methods=['PUT'])
def update_menu():
    # Update menu for a specific day
    try:
        data = request.get_json()
        day = data.get('day')
        breakfast = data.get('breakfast')
        lunch = data.get('lunch')
        snacks = data.get('snacks')
        dinner = data.get('dinner')
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute(
            "UPDATE mess_menu SET breakfast = ?, lunch = ?, snacks = ?, dinner = ? WHERE day = ?",
            (breakfast, lunch, snacks, dinner, day)
        )
        conn.commit()
        
        return jsonify({'message': 'Menu updated successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@admin_bp.route('/all-students', methods=['GET'])
def get_all_students():
    # Get all students for fee tracking
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("SELECT * FROM students ORDER BY name")
        students = cursor.fetchall()
        
        result = []
        for student in students:
            result.append({
                'id': student['id'],
                'name': student['name'],
                'year': student['year'],
                'branch': student['branch'],
                'class_section': student['class_section'],
                'fee_status': student['fee_status'],
                'room_number': student['room_number']
            })
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()