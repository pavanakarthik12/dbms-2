from flask import Blueprint, request, jsonify
import sqlite3
from database.connection import get_db_connection

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    
    if not username or not password:
        return jsonify({'error': 'Username and password are required'}), 400
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Check credentials
        cursor.execute(
            "SELECT u.id, u.username, u.role, s.name, s.room_number FROM users u LEFT JOIN students s ON u.id = s.user_id WHERE u.username = ? AND u.password = ?",
            (username, password)
        )
        user = cursor.fetchone()
        
        if user:
            user_data = {
                'id': user['id'],
                'username': user['username'],
                'role': user['role']
            }
            
            # Add student details if user is a student
            if user['role'] == 'student':
                user_data['studentDetails'] = {
                    'name': user['name'],
                    'room_number': user['room_number']
                }
            
            return jsonify({'user': user_data}), 200
        else:
            return jsonify({'error': 'Invalid credentials'}), 401
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@auth_bp.route('/profile', methods=['GET'])
def profile():
    # This would typically require authentication
    # For now, we'll return a placeholder
    return jsonify({'message': 'Profile endpoint'}), 200