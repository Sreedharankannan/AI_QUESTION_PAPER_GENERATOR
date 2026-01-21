import os
from docx import Document
from pypdf import PdfReader
from pptx import Presentation

def extract_text_from_file(filepath):
    """
    Extracts text from .docx, .pdf, .pptx, and .txt files.
    """
    try:
        # Get the file extension safely
        _, ext = os.path.splitext(filepath)
        ext = ext.lower().replace('.', '')  # remove the dot, e.g., '.pdf' -> 'pdf'

        text_content = []

        # 1. Handle PDF
        if ext == 'pdf':
            with open(filepath, 'rb') as f:
                reader = PdfReader(f)
                for page in reader.pages:
                    extracted = page.extract_text()
                    if extracted:
                        text_content.append(extracted)

        # 2. Handle Word (.docx)
        elif ext == 'docx':
            doc = Document(filepath)
            for para in doc.paragraphs:
                text_content.append(para.text)

        # 3. Handle PowerPoint (.pptx) - Replaces textract
        elif ext == 'pptx':
            prs = Presentation(filepath)
            for slide in prs.slides:
                for shape in slide.shapes:
                    if hasattr(shape, "text"):
                        text_content.append(shape.text)

        # 4. Handle Text files (.txt) - Replaces textract
        elif ext == 'txt':
            with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
                text_content.append(f.read())

        # 5. Legacy formats (.doc, .ppt)
        # Note: .doc and .ppt are binary formats and are hard to read in Python without 
        # system tools (like antiword) which caused your installation errors.
        elif ext in ['doc', 'ppt']:
            return "Error: Please convert legacy .doc/.ppt files to .docx/.pptx before uploading."

        else:
            return f"Unsupported file format: .{ext}"

        # Join all extracted lines
        return "\n".join(text_content)

    except Exception as e:
        print(f"NLP Extraction Error: {e}")
        return ""