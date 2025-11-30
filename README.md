# Text Paraphraser

A web application that allows users to input text and get AI-powered paraphrased versions using the Pegasus language model.

## Features

- Simple and intuitive user interface
- Real-time text paraphrasing
- Copy to clipboard functionality
- Responsive design for all devices

## Technology Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Flask (Python)
- **NLP Model**: Pegasus (from Hugging Face Transformers)

## Setup Instructions

### Prerequisites

- Python 3.7 or higher
- pip (Python package manager)
- A modern web browser

### Installation

1. Clone this repository:
   ```
   git clone https://github.com/yourusername/Paraphraser.git
   cd Paraphraser
   ```

2. Create and activate a virtual environment (recommended):
   ```
   python -m venv .venv
   # On Windows
   .venv\Scripts\activate
   # On macOS/Linux
   source .venv/bin/activate
   ```

3. Install the required dependencies:
   ```
   pip install -r requirements.txt
   ```

### Running the Application

1. Start the backend server:
   ```
   cd backend
   python app.py
   ```
   The server will start at http://localhost:5000

2. Open the frontend in your browser:
   - Simply open the `frontend/index.html` file in your web browser
   - Or serve it using a simple HTTP server:
     ```
     # From the project root
     cd frontend
     # If you have Python 3
     python -m http.server 8000
     ```
     Then access the application at http://localhost:8000

## Usage

1. Enter the text you want to paraphrase in the left text area
2. Click the "Paraphrase" button
3. Wait for the AI model to process your text
4. View the paraphrased result in the right panel
5. Use the "Copy to Clipboard" button to copy the paraphrased text

## Notes

- The first paraphrase request may take longer as the model needs to be loaded into memory
- For optimal performance, keep input text under 500 words
- Internet connection is required for the first run to download the model

## License

MIT License
