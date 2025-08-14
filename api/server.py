from http.server import HTTPServer, BaseHTTPRequestHandler
import random
import json
import base64
import sqlite3

HOST = 'localhost'
PORT = 5500

def getImg(path):    
    with open(path, 'rb') as f:
        return base64.b64encode(f.read()).decode('utf-8')

db = sqlite3.connect('./api/database.db')
cursor = db.cursor()
# cursor.execute('CREATE TABLE components_pc (title text, img text, description text, price float, stars int)')
# for element in responce_data:
#     cursor.execute('INSERT INTO components_pc (title, img, description, price, stars) VALUES (?, ?, ?, ?, ?)',
#         (element['title'], element['img'], element['description'], element['price'], element['stars'])
#     )
# db.commit()
# cursor.execute('CREATE TABLE laptops (title text, img text, description text, price float, stars int)')

class JsonServer(BaseHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()
    
    def do_GET(self):
        endpoints = {
            '/goods/all': lambda cursor: (
                cursor.execute("SELECT rowid, * FROM allgoods"),
                data := [dict(zip([desc[0] for desc in cursor.description], row)) for row in cursor.fetchall()],
                random.shuffle(data),
                data[:6]
            )[-1],

            '/goods/components_pc': lambda cursor: (
                cursor.execute("SELECT rowid, * FROM allgoods WHERE category='components_pc'"),
                data := [dict(zip([desc[0] for desc in cursor.description], row)) for row in cursor.fetchall()],
                random.shuffle(data),
                data
            )[-1],

            '/goods/laptops': lambda cursor: (
                cursor.execute("SELECT rowid, * FROM allgoods WHERE category='laptops'"),
                data := [dict(zip([desc[0] for desc in cursor.description], row)) for row in cursor.fetchall()],
                random.shuffle(data),
                data
            )[-1],

            '/goods/computers': lambda cursor: (
                cursor.execute("SELECT rowid, * FROM allgoods WHERE category='computers'"),
                data := [dict(zip([desc[0] for desc in cursor.description], row)) for row in cursor.fetchall()],
                random.shuffle(data),
                data
            )[-1],
        }

        if self.path in endpoints:
            response_data = endpoints[self.path](cursor)

            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(response_data).encode('utf-8'))
        else:
            self.send_response(404)
            self.end_headers()
            self.wfile.write(b"404 Not Found")

server = HTTPServer((HOST, PORT), JsonServer)
print(f'Server is running at http://{HOST}:{PORT}')
try:
    server.serve_forever()
except KeyboardInterrupt:
    db.close()
    server.server_close()
    print("Server stopped.")
