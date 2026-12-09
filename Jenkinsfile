pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
        timestamps()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Tools') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'docker version'
            }
        }

        stage('Build') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Test') {
            steps {
                bat 'npm test'
            }
        }

        stage('Security Scan') {
            steps {
                bat 'npm audit --audit-level=high'
            }
        }

        stage('Docker Build') {
            steps {
                bat 'docker build -t cicd-app:%BUILD_NUMBER% .'
            }
        }

        stage('Deploy with Rollback') {
            steps {
                powershell '''
                $ErrorActionPreference = "Stop"

                function Test-Health {
                    for ($i = 0; $i -lt 15; $i++) {
                        try {
                            $r = Invoke-RestMethod `
                                http://localhost:8081/health `
                                -TimeoutSec 3

                            if ($r.status -eq "healthy") {
                                return $true
                            }
                        } catch {}
                        Start-Sleep -Seconds 2
                    }
                    return $false
                }

                $previous = docker ps -a `
                    --filter "name=^/cicd-app$" `
                    --format "{{.Image}}"

                if ($LASTEXITCODE -ne 0) {
                    throw "Cannot inspect Docker containers"
                }

                if ($previous) {
                    if (-not (Test-Health)) {
                        throw "Existing deployment is not healthy"
                    }

                    docker rm -f cicd-app

                    if ($LASTEXITCODE -ne 0) {
                        throw "Cannot remove existing container"
                    }
                }

                try {
                    docker run -d --name cicd-app `
                        -p 127.0.0.1:8081:3000 `
                        "cicd-app:$env:BUILD_NUMBER"

                    if ($LASTEXITCODE -ne 0) {
                        throw "Container startup failed"
                    }

                    if (-not (Test-Health)) {
                        throw "Health check failed"
                    }

                    Write-Host "Deployment Successful"

                } catch {
                    Write-Host "Deployment failed. Starting rollback."

                    docker rm -f cicd-app

                    if ($previous) {
                        docker run -d --name cicd-app `
                            -p 127.0.0.1:8081:3000 `
                            $previous

                        if ($LASTEXITCODE -ne 0) {
                            throw "Rollback startup failed"
                        }

                        if (Test-Health) {
                            Write-Host "Rollback Successful"
                        } else {
                            throw "Rollback health check failed"
                        }
                    } else {
                        Write-Host "No previous image available"
                    }

                    throw "New deployment failed"
                }
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline Successful'
        }
        failure {
            echo 'CI/CD Pipeline Failed - Check Console Output'
        }
    }
}

