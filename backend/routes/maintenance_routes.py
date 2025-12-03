from flask import Blueprint, request, jsonify
import sqlite3
from database.connection import get_db_connection

maintenance_bp = Blueprint('maintenance', __name__)

@maintenance_bp.route('/student/<int:student_id>', methods=['GET'])
def get_student_maintenance_requests(student_id):
    # Get maintenance requests for a specific student
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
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

@maintenance_bp.route('/all', methods=['GET'])
def get_all_maintenance_requests():
    # Get all maintenance requests (for admin)
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("""
            SELECT m.*, s.name, s.room_number 
            FROM maintenance m 
            JOIN students s ON m.student_id = s.id
            ORDER BY m.id DESC
        """)
        requests = cursor.fetchall()
        
        # Convert to list of dictionaries
        result = []
        for req in requests:
            result.append({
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
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@maintenance_bp.route('/', methods=['POST'])
def create_maintenance_request():
    # Create a new maintenance request
    try:
        data = request.get_json()
        user_id = data.get('student_id')  # Frontend sends user_id as student_id
        type = data.get('type')
        description = data.get('description')
        urgency = data.get('urgency')
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Convert user_id to student_id
        cursor.execute("SELECT id FROM students WHERE user_id = ?", (user_id,))
        student = cursor.fetchone()
        
        if not student:
            return jsonify({'error': 'Student not found'}), 404
        
        student_id = student['id']
        
        cursor.execute(
            "INSERT INTO maintenance (student_id, type, description, urgency, date) VALUES (?, ?, ?, ?, DATE('now'))",
            (student_id, type, description, urgency)
        )
        conn.commit()
        
        return jsonify({'message': 'Maintenance request created successfully'}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@maintenance_bp.route('/<int:id>', methods=['PUT'])
def update_maintenance_request(id):
    # Update maintenance request status
    try:
        data = request.get_json()
        status = data.get('status')
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute(
            "UPDATE maintenance SET status = ? WHERE id = ?",
            (status, id)
        )
        conn.commit()
        
        return jsonify({'message': 'Maintenance request updated successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@maintenance_bp.route('/<int:id>', methods=['DELETE'])
def delete_maintenance_request(id):
    # Delete a maintenance request
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("DELETE FROM maintenance WHERE id = ?", (id,))
        conn.commit()
        
        return jsonify({'message': 'Maintenance request deleted successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()