const express = require('express');
const { randomGreets } = require("./greets");

const app = express();

app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

app.get("/api/greets", (req, res) => {
    res.json({ greet: randomGreets() });
});

// עמוד ברכות (Homepage)
app.get("/", (req, res) => {
    const greet = randomGreets();

    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Greets Factory</title>

        <style>
            * {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
            }

            body {
                min-height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
                font-family: Arial, sans-serif;
                background: linear-gradient(135deg, #667eea, #764ba2);
            }

            .container {
                width: 90%;
                max-width: 600px;
                padding: 50px 30px;
                text-align: center;
                background: white;
                border-radius: 25px;
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
            }

            .emoji {
                font-size: 70px;
                margin-bottom: 20px;
            }

            h1 {
                color: #5a4fcf;
                font-size: 42px;
                margin-bottom: 20px;
            }

            p {
                min-height: 60px;
                padding: 20px;
                margin-bottom: 25px;
                background: #f3f1ff;
                border-radius: 15px;
                font-size: 22px;
                color: #555;
            }

            button {
                border: none;
                padding: 15px 30px;
                background: #5a4fcf;
                color: white;
                font-size: 18px;
                font-weight: bold;
                border-radius: 12px;
                cursor: pointer;
            }

            button:hover {
                background: #463bb5;
            }
        </style>
    </head>

    <body>
        <div class="container">
            <div class="emoji">😊</div>

            <h1>Greets Factory</h1>

            <p id="greeting">
                ${greet}
            </p>

            <button onclick="getGreeting()">
                More Greeting ✨
            </button>
        </div>

        <script>
            async function getGreeting() {
                const response = await fetch("/api/greets");
                const data = await response.json();

                document.getElementById("greeting").textContent = data.greet;
            }
        </script>
    </body>
    </html>
    `);
});

const port = 8000;

app.listen(port, () => {
    console.log(`App is running on port ${port}`);
});