const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>My CI/CD App</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                margin: 0;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
            }
            .container {
                text-align: center;
                padding: 40px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 20px;
                backdrop-filter: blur(10px);
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            }
            h1 {
                margin: 0 0 20px 0;
                font-size: 2.5em;
                text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
            }
            p {
                font-size: 1.2em;
                margin: 10px 0;
            }
            .version {
                background: #ffd700;
                color: #333;
                padding: 5px 15px;
                border-radius: 20px;
                display: inline-block;
                margin-top: 15px;
                font-weight: bold;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🚀 Добро пожаловать!</h1>
            <p>Это мое первое приложение с CI/CD</p>
            <p>Автоматическое развертывание работает!</p>
            <div class="version">🎉 Версия 2.0 - Auto Deploy работает!</div>
            <p style="margin-top: 30px; font-size: 0.9em;">
                Разработал: Кочеткова Арина<br>
                Группа: БИК2505
            </p>
        </div>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});