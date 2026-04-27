#!/bin/bash

# Root folder
mkdir -p crud-docker-app

cd crud-docker-app || exit

# Create docker-compose file
touch docker-compose.yml

# Backend structure
mkdir -p backend
touch backend/Dockerfile
touch backend/server.js
touch backend/package.json

# Frontend structure
mkdir -p frontend
touch frontend/Dockerfile
touch frontend/index.html

echo "✅ Project structure created successfully!"

