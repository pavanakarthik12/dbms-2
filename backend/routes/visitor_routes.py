from flask import Blueprint, request, jsonify
from database.connection import get_db_connection

visitors_bp = Blueprint('visitors', __name__)

@visitors_bp.route('/', methods=['GET'])
def get_visitors():
    # Get all visitors with student details
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("""
            SELECT v.*, s.name as student_name, s.room_number 
            FROM visitors v 
            JOIN students s ON v.student_id = s.id
            ORDER BY v.entry_time DESC
        """)
        visitors = cursor.fetchall()
        
        result = []
        for visitor in visitors:
            result.append({
                'id': visitor['id'],
                'visitor_name': visitor['visitor_name'],
                'visitor_phone': visitor['visitor_phone'],
                'student_id': visitor['student_id'],
                'student_name': visitor['student_name'],
                'room_number': visitor['room_number'],
                'purpose': visitor['purpose'],
                'entry_time': visitor['entry_time'],
                'exit_time': visitor['exit_time']
            })
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@visitors_bp.route('/', methods=['POST'])
def add_visitor():
    # Register new visitor
    try:
        data = request.get_json()
        visitor_name = data.get('visitor_name')
        visitor_phone = data.get('visitor_phone')
        student_id = data.get('student_id')
        purpose = data.get('purpose')
        entry_time = data.get('entry_time')
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute(
            "INSERT INTO visitors (visitor_name, visitor_phone, student_id, purpose, entry_time) VALUES (?, ?, ?, ?, ?)",
            (visitor_name, visitor_phone, student_id, purpose, entry_time)
        )
        conn.commit()
        
        return jsonify({'message': 'Visitor registered successfully'}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@visitors_bp.route('/<int:visitor_id>', methods=['PUT'])
def update_visitor(visitor_id):
    # Update visitor (mainly for checkout)
    try:
        data = request.get_json()
        exit_time = data.get('exit_time')
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute(
            "UPDATE visitors SET exit_time = ? WHERE id = ?",
            (exit_time, visitor_id)
        )
        conn.commit()
        
        return jsonify({'message': 'Visitor checked out successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()
