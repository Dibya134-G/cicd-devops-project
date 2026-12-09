# DevOps CI/CD Automation Project

## Developed By
Dibya Lochan Pradhan

## Technologies
- Jenkins
- Git and GitHub
- Docker
- Node.js
- Express.js
- Windows PowerShell

## Architecture
Developer -> GitHub -> Jenkins -> Testing -> Docker Build -> Deployment -> Health Check

## Pipeline Stages
1. Source Code Checkout
2. Tool Verification
3. Dependency Installation
4. Automated Testing
5. Docker Image Build
6. Container Deployment
7. Application Health Check

## Features
- Automated CI/CD pipeline
- GitHub SCM polling
- Automated application testing
- Versioned Docker images
- Containerized application deployment
- Application health monitoring

## Application URLs
- Application: http://localhost:8081
- Health Check: http://localhost:8081/health
- Jenkins: http://localhost:8080

## Run Locally
    npm install
    npm test
    npm start

## Docker Deployment
    docker build -t cicd-app .
    docker run -d -p 127.0.0.1:8081:3000 cicd-app

## Author
Dibya Lochan Pradhan
