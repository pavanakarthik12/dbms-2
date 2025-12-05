from flask import Blueprint, request, jsonify
from database.connection import get_db_connection

inventory_bp = Blueprint('inventory', __name__)

@inventory_bp.route('/', methods=['GET'])
def get_inventory():
    # Get all inventory items
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("SELECT * FROM inventory ORDER BY category, name")
        items = cursor.fetchall()
        
        result = []
        for item in items:
            result.append({
                'id': item['id'],
                'name': item['name'],
                'category': item['category'],
                'quantity': item['quantity'],
                'location': item['location'],
                'status': item['status']
            })
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@inventory_bp.route('/', methods=['POST'])
def add_inventory():
    # Add new inventory item
    try:
        data = request.get_json()
        name = data.get('name')
        category = data.get('category')
        quantity = data.get('quantity')
        location = data.get('location')
        status = data.get('status', 'Available')
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute(
            "INSERT INTO inventory (name, category, quantity, location, status) VALUES (?, ?, ?, ?, ?)",
            (name, category, quantity, location, status)
        )
        conn.commit()
        
        return jsonify({'message': 'Inventory item added successfully'}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@inventory_bp.route('/<int:item_id>', methods=['PUT'])
def update_inventory(item_id):
    # Update inventory item
    try:
        data = request.get_json()
        name = data.get('name')
        category = data.get('category')
        quantity = data.get('quantity')
        location = data.get('location')
        status = data.get('status')
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute(
            "UPDATE inventory SET name = ?, category = ?, quantity = ?, location = ?, status = ? WHERE id = ?",
            (name, category, quantity, location, status, item_id)
        )
        conn.commit()
        
        return jsonify({'message': 'Inventory item updated successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@inventory_bp.route('/<int:item_id>', methods=['DELETE'])
def delete_inventory(item_id):
    # Delete inventory item
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("DELETE FROM inventory WHERE id = ?", (item_id,))
        conn.commit()
        
        return jsonify({'message': 'Inventory item deleted successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()
