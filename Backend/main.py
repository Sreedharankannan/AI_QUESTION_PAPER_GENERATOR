from flask import Flask
from flask_cors import CORS
from login import login_blueprint
from signup import signup_blueprint
from upload_routes import upload_blueprint
from generate_questions import generate_bp

app = Flask(__name__)
CORS(app)

# Register route blueprints
app.register_blueprint(login_blueprint)
app.register_blueprint(signup_blueprint)
app.register_blueprint(upload_blueprint)
app.register_blueprint(generate_bp)

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
