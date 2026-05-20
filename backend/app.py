from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/hello', methods=['GET'])
def hello():
    username = request.args.get('username')
    if not username:
        return jsonify({"message": "Привет, незнакомец!"})
    else:
        return jsonify({"message": f"Привет, {username}!"})

if __name__ == '__main__':
    app.run(debug=True)