from flask import Flask, request, jsonify
from flask_cors import CORS
# import google.generativeai as genai

app = Flask(__name__)
# Enable CORS so our Next.js frontend can communicate with this backend securely
CORS(app)

# Note: Developers will configure their Gemini API here
# genai.configure(api_key="YOUR_GEMINI_API_KEY")

@app.route('/', methods=['GET'])
def home():
    return jsonify({"message": "Welcome to the Hybrid AI Web Starter API!"})

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.json
        user_message = data.get('message', '')
        
        if not user_message:
            return jsonify({"error": "Message is required"}), 400

        # Typically, you would send the user_message to the Gemini API here
        # response = model.generate_content(user_message)
        # bot_reply = response.text
        
        # For this starter template, we return a mock response to verify the connection
        bot_reply = f"AI Backend received your message: '{user_message}'. (Integrate your AI logic here!)"
        
        return jsonify({"reply": bot_reply})

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    # Run the server on port 5000
    app.run(debug=True, port=5000)
