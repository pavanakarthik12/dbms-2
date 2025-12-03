from flask import Blueprint, request, jsonify
import sqlite3
from database.connection import get_db_connection

student_bp = Blueprint('student', __name__)

@student_bp.route('/dashboard', methods=['GET'])
def student_dashboard():
    # This would typically require authentication and student ID
    # For now, we'll return a placeholder
    return jsonify({'message': 'Student dashboard endpoint'}), 200

@student_bp.route('/profile/<int:user_id>', methods=['GET'])
def student_profile(user_id):
    # Get student profile data
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Get student data by user_id
        cursor.execute(
            """SELECT s.*, u.username 
               FROM students s 
               JOIN users u ON s.user_id = u.id 
               WHERE s.user_id = ?""",
            (user_id,)
        )
        student = cursor.fetchone()
        
        if student:
            student_data = {
                'id': student['id'],
                'user_id': student['user_id'],
                'username': student['username'],
                'name': student['name'],
                'year': student['year'],
                'branch': student['branch'],
                'class_section': student['class_section'],
                'fee_status': student['fee_status'],
                'room_number': student['room_number']
            }
            return jsonify(student_data), 200
        else:
            return jsonify({'error': 'Student not found'}), 404
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@student_bp.route('/roommates/<room_number>', methods=['GET'])
def student_roommates(room_number):
    # Get roommates for a specific room
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Get students in the same room (excluding the current student)
        cursor.execute(
            """SELECT id, name, year, branch, class_section 
               FROM students 
               WHERE room_number = ?""",
            (room_number,)
        )
        roommates = cursor.fetchall()
        
        # Convert to list of dictionaries
        result = []
        for roommate in roommates:
            result.append({
                'id': roommate['id'],
                'name': roommate['name'],
                'year': roommate['year'],
                'branch': roommate['branch'],
                'class_section': roommate['class_section']
            })
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@student_bp.route('/maintenance/<int:user_id>', methods=['GET'])
def student_maintenance(user_id):
    # Get maintenance requests for a specific student by user_id
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # First get the student_id from user_id
        cursor.execute("SELECT id FROM students WHERE user_id = ?", (user_id,))
        student = cursor.fetchone()
        
        if not student:
            return jsonify([]), 200
        
        student_id = student['id']
        
        cursor.execute(
            "SELECT * FROM maintenance WHERE student_id = ? ORDER BY id DESC",
            (student_id,)
        )
        requests = cursor.fetchall()
        
        # Convert to list of dictionaries
        result = []
        for req in requests:
            result.append({
                'id': req['id'],
                'student_id': req['student_id'],
                'type': req['type'],
                'description': req['description'],
                'urgency': req['urgency'],
                'status': req['status'],
                'date': req['date']
            })
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@student_bp.route('/complaints/<int:user_id>', methods=['GET'])
def student_complaints(user_id):
    # Get complaints for a specific student by user_id
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # First get the student_id from user_id
        cursor.execute("SELECT id FROM students WHERE user_id = ?", (user_id,))
        student = cursor.fetchone()
        
        if not student:
            return jsonify([]), 200
        
        student_id = student['id']
        
        cursor.execute(
            "SELECT * FROM complaints WHERE student_id = ? ORDER BY id DESC",
            (student_id,)
        )
        complaints = cursor.fetchall()
        
        # Convert to list of dictionaries
        result = []
        for complaint in complaints:
            result.append({
                'id': complaint['id'],
                'student_id': complaint['student_id'],
                'title': complaint['title'],
                'description': complaint['description'],
                'status': complaint['status'],
                'date': complaint['date']
            })
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@student_bp.route('/room-change', methods=['GET'])
def room_change_requests():
    # This would typically require authentication
    # For now, we'll return a placeholder
    return jsonify({'message': 'Room change requests endpoint'}), 200