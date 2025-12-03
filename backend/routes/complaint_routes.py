from flask import Blueprint, request, jsonify
import sqlite3
from database.connection import get_db_connection

complaint_bp = Blueprint('complaints', __name__)

@complaint_bp.route('/student/<int:student_id>', methods=['GET'])
def get_student_complaints(student_id):
    # Get complaints for a specific student
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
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

@complaint_bp.route('/all', methods=['GET'])
def get_all_complaints():
    # Get all complaints (for admin)
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("""
            SELECT c.*, s.name, s.room_number 
            FROM complaints c 
            JOIN students s ON c.student_id = s.id
            ORDER BY c.id DESC
        """)
        complaints = cursor.fetchall()
        
        # Convert to list of dictionaries
        result = []
        for complaint in complaints:
            result.append({
                'id': complaint['id'],
                'student_id': complaint['student_id'],
                'student_name': complaint['name'],
                'room_number': complaint['room_number'],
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

@complaint_bp.route('/', methods=['POST'])
def create_complaint():
    # Create a new complaint
    try:
        data = request.get_json()
        user_id = data.get('student_id')  # Frontend sends user_id as student_id
        title = data.get('title')
        description = data.get('description')
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Convert user_id to student_id
        cursor.execute("SELECT id FROM students WHERE user_id = ?", (user_id,))
        student = cursor.fetchone()
        
        if not student:
            return jsonify({'error': 'Student not found'}), 404
        
        student_id = student['id']
        
        cursor.execute(
            "INSERT INTO complaints (student_id, title, description, date) VALUES (?, ?, ?, DATE('now'))",
            (student_id, title, description)
        )
        conn.commit()
        
        return jsonify({'message': 'Complaint created successfully'}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@complaint_bp.route('/<int:id>', methods=['PUT'])
def update_complaint(id):
    # Update complaint status
    try:
        data = request.get_json()
        status = data.get('status')
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute(
            "UPDATE complaints SET status = ? WHERE id = ?",
            (status, id)
        )
        conn.commit()
        
        return jsonify({'message': 'Complaint updated successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@complaint_bp.route('/<int:id>', methods=['DELETE'])
def delete_complaint(id):
    # Delete a complaint
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("DELETE FROM complaints WHERE id = ?", (id,))
        conn.commit()
        
        return jsonify({'message': 'Complaint deleted successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()