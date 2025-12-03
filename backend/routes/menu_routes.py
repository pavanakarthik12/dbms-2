from flask import Blueprint, request, jsonify
import sqlite3
from database.connection import get_db_connection

menu_bp = Blueprint('menu', __name__)

@menu_bp.route('/', methods=['GET'])
def get_menu():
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

@menu_bp.route('/today', methods=['GET'])
def get_todays_special():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("SELECT dish_name FROM todays_special WHERE id = 1")
        special = cursor.fetchone()
        
        if special:
            return jsonify({'dish': special['dish_name']}), 200
        else:
            return jsonify({'dish': 'Not set'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@menu_bp.route('/today', methods=['PUT'])
def update_todays_special():
    # This would typically require admin authentication
    data = request.get_json()
    dish_name = data.get('dish_name')
    
    if not dish_name:
        return jsonify({'error': 'Dish name is required'}), 400
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute(
            "INSERT OR REPLACE INTO todays_special (id, dish_name) VALUES (?, ?)",
            (1, dish_name)
        )
        conn.commit()
        
        return jsonify({'message': 'Today\'s special updated successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()