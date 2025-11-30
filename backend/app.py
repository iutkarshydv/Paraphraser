from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import PegasusForConditionalGeneration, PegasusTokenizer
import torch

app = Flask(__name__)
CORS(app)

# Load model and tokenizer
MODEL_NAME = "google/pegasus-xsum"
tokenizer = None
model = None

def load_model():
    global tokenizer, model
    tokenizer = PegasusTokenizer.from_pretrained(MODEL_NAME)
    model = PegasusForConditionalGeneration.from_pretrained(MODEL_NAME)
    print("Model loaded successfully!")

@app.route('/paraphrase', methods=['POST'])
def paraphrase_text():
    data = request.json
    text = data.get('text', '')
    
    if not text:
        return jsonify({'error': 'No text provided'}), 400
    
    # Ensure model is loaded
    if tokenizer is None or model is None:
        load_model()
    
    # Tokenize and generate paraphrased text
    inputs = tokenizer(text, return_tensors="pt", truncation=True, max_length=512)
    outputs = model.generate(
        inputs['input_ids'],
        max_length=150,
        num_beams=4,
        length_penalty=2.0,
        early_stopping=True,
        num_return_sequences=1
    )
    
    paraphrased_text = tokenizer.decode(outputs[0], skip_special_tokens=True)
    
    return jsonify({'original': text, 'paraphrased': paraphrased_text})

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy'})

if __name__ == '__main__':
    print("Loading model...")
    load_model()
    print("Starting server...")
    app.run(debug=True, host='0.0.0.0', port=5000)
