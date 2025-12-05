from flask import Flask
from flask_cors import CORS
import os

def create_app():
    app = Flask(__name__)
    CORS(app)
    
    # Configuration
    app.config['SECRET_KEY'] = 'your-secret-key-here'
    app.config['DATABASE'] = os.path.join(os.path.dirname(__file__), 'database', 'hostel.db')
    
    # Register blueprints
    from routes.auth_routes import auth_bp
    from routes.student_routes import student_bp
    from routes.admin_routes import admin_bp
    from routes.menu_routes import menu_bp
    from routes.complaint_routes import complaint_bp
    from routes.maintenance_routes import maintenance_bp
    from routes.inventory_routes import inventory_bp
    from routes.visitor_routes import visitors_bp
    
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(student_bp, url_prefix='/api/student')
    app.register_blueprint(admin_bp, url_prefix='/api/admin')
    app.register_blueprint(menu_bp, url_prefix='/api/menu')
    app.register_blueprint(complaint_bp, url_prefix='/api/complaints')
    app.register_blueprint(maintenance_bp, url_prefix='/api/maintenance')
    app.register_blueprint(inventory_bp, url_prefix='/api/admin/inventory')
    app.register_blueprint(visitors_bp, url_prefix='/api/admin/visitors')
    
    @app.route('/')
    def home():
        return {'message': 'Hostel Management System API'}
    
    return app

if __name__ == '__main__':
    app = create_app()
    app.run(host='127.0.0.1', port=5000, debug=True)