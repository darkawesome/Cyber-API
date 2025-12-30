# filepath: /home/banana/Documents/Code/api.py
from flask import Flask, jsonify
import psycopg2

app = Flask(__name__)

# Database connection details
DB_CONFIG = {
    'dbname': 'neondb',
    'user': 'web_anon',
    'password': 'npg_TUh8pOKJA5in',
    'host': 'ep-fancy-violet-a5uglrbm-pooler.us-east-2.aws.neon.tech',
    'port': '5432',
    'sslmode': 'require' # This is required for the connection to work
    
}

def get_db_connection():
    return psycopg2.connect(**DB_CONFIG)

@app.route('/api/data', methods=['GET'])
def get_data():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM public.data;')
        rows = cursor.fetchall()
        cursor.close()
        conn.close()

        # Convert rows to a list of dictionaries
        data = [dict(zip([desc[0] for desc in cursor.description], row)) for row in rows]
        return jsonify(data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)