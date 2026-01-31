from flask import Flask, render_template, request
import sqlite3
from config import GOOGLE_MAPS_API_KEY

app = Flask(__name__)

def create_database():
    conn = sqlite3.connect('products.db')
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY,
            name TEXT,
            description TEXT,
            image_url TEXT,
            environmental_impact TEXT,
            social_impact TEXT
        )
    """)

    conn.commit()
    conn.close()

# Call the setup function before the app runs
create_database() 

@app.route('/')
def index():
    conn = sqlite3.connect('products.db')
    products = conn.execute("SELECT * FROM products").fetchall()
    conn.close()
    return render_template('index.html', products=products) 

@app.route('/product/<product_id>')
def product(product_id):
    conn = sqlite3.connect('products.db')
    product = conn.execute("SELECT * FROM products WHERE id=?", (product_id,)).fetchone()
    conn.close()
    return render_template('product.html', product=product)

@app.route('/map')
def map_page():
    return render_template('map.html', api_key=GOOGLE_MAPS_API_KEY)

if __name__ == '__main__':
    app.run(debug=True)
