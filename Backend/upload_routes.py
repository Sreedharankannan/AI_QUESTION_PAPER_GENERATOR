from flask import Blueprint, request, jsonify
import os
from werkzeug.utils import secure_filename
from db_config import get_db_connection
from nlp_utils import extract_text_from_file

upload_blueprint = Blueprint('upload', __name__)

UPLOAD_FOLDER = os.path.join(os.getcwd(), "uploads")
EXTRACTED_FOLDER = os.path.join(os.getcwd(), "extracted")

ALLOWED_EXTENSIONS = {'pdf', 'doc', 'docx', 'txt', 'ppt', 'pptx'}

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(EXTRACTED_FOLDER, exist_ok=True)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@upload_blueprint.route('/upload-document', methods=['POST'])
def upload_document():
    if 'file' not in request.files:
        return jsonify({"success": False, "message": "No file part"})

    file = request.files['file']
    if file.filename == '':
        return jsonify({"success": False, "message": "No selected file"})

    if not file or not allowed_file(file.filename):
        return jsonify({"success": False, "message": "Unsupported file format"})

    try:
        filename = secure_filename(file.filename)
        filepath = os.path.join(UPLOAD_FOLDER, filename)
        file.save(filepath)

        # Step 1: Extract content
        try:
            extracted_text = extract_text_from_file(filepath)
            if not extracted_text.strip():
                print(f"[Error] No text extracted from file: {filepath}")
                return jsonify({"success": False, "message": "No extractable text found in the document."})
        except Exception as e:
            print("Error during extraction:", e)
            return jsonify({"success": False, "message": "Failed to extract content from file."})

        # Step 2: Save extracted content to a text file
        extracted_filename = f"{os.path.splitext(filename)[0]}_extracted.txt"
        extracted_filepath = os.path.join(EXTRACTED_FOLDER, extracted_filename)

        with open(extracted_filepath, 'w', encoding='utf-8') as f:
            f.write(extracted_text)

        # Step 3: Save to database
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            """INSERT INTO uploaded_documents 
               (filename, filepath, extracted_path) 
               VALUES (%s, %s, %s)""",
            (filename, filepath, extracted_filepath)
        )
        conn.commit()

        return jsonify({
            "success": True,
            "message": "File uploaded, content extracted, and saved",
            "filename": filename,
            "filepath": filepath,
            "extracted_path": extracted_filepath,
            "extracted_content": extracted_text  # Optional: useful for debugging or frontend
        })

    except Exception as e:
        print("Upload Error:", e)
        return jsonify({"success": False, "message": "Error during file processing"}), 500

    finally:
        if 'cursor' in locals(): cursor.close()
        if 'conn' in locals(): conn.close()
