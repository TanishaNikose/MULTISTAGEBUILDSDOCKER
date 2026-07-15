from flask import Flask

app = Flask(__name__)

@app.route("/")
def home():
    return """
    <h1>Hello Tanisha 👋</h1>
    <h2>Welcome to your first Python Docker Application!</h2>
    <p>This application is running inside a Docker container.</p>
    """

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)