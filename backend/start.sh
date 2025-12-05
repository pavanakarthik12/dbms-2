#!/bin/bash

# Initialize database on first run
if [ ! -f database/hostel.db ]; then
    echo "Initializing database..."
    python database/init_db.py
fi

# Start the application
exec gunicorn wsgi:app --bind 0.0.0.0:$PORT
