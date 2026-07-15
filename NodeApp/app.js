const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Node.js Docker App</title>
        <style>
            body{
                font-family: Arial, sans-serif;
                background: linear-gradient(to right, #667eea, #764ba2);
                color: white;
                display:flex;
                justify-content:center;
                align-items:center;
                height:100vh;
                margin:0;
            }
            .card{
                background: rgba(255,255,255,0.15);
                padding:40px;
                border-radius:15px;
                text-align:center;
                backdrop-filter: blur(10px);
                box-shadow:0 10px 20px rgba(0,0,0,0.2);
            }
            h1{
                font-size:40px;
            }
            p{
                font-size:20px;
            }
        </style>
    </head>
    <body>
        <div class="card">
            <h1>🚀 Hello Tanisha!</h1>
            <p>Welcome to your first Node.js Docker Application.</p>
            <p>Running successfully inside Docker Container ❤️</p>
        </div>
    </body>
    </html>
    `);
});

const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});