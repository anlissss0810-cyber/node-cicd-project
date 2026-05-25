# My CI/CD Project

## 🌐 Live Demo

Приложение развернуто в облаке (Render):  
👉 https://my-cicd-app-j1a8.onrender.com

## 🚀 CI/CD Pipeline

Этот проект использует:
- GitHub Actions для автоматической сборки Docker образа
- Docker Hub для хранения образов
- Render для автоматического деплоя

Каждый push в ветку `main` автоматически:
1. Собирает Docker образ
2. Публикует в Docker Hub
3. Разворачивает на Render

## 🛠️ Локальный запуск

```bash
docker build -t my-app .
docker run -p 3000:3000 my-app
