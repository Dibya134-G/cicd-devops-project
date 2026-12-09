pipeline {
    agent any

    options {
        disableConcurrentBuilds()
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

        stage('Docker Build') {
            steps {
                bat 'docker build -t cicd-app:%BUILD_NUMBER% .'
            }
        }

        stage('Deploy') {
            steps {
                bat '''
                docker rm -f cicd-app 2>nul
                docker run -d --name cicd-app -p 127.0.0.1:8081:3000 cicd-app:%BUILD_NUMBER%
                '''
            }
        }

        stage('Health Check') {
            steps {
                powershell '''
                $healthy = $false
                for ($i = 0; $i -lt 15; $i++) {
                    try {
                        $r = Invoke-RestMethod http://localhost:8081/health
                        if ($r.status -eq "healthy") {
                            $healthy = $true
                            break
                        }
                    } catch {}
                    Start-Sleep -Seconds 2
                }
                if (-not $healthy) {
                    throw "Application health check failed"
                }
                Write-Host "Application is healthy"
                '''
            }
        }
    }

    post {
        success {
            echo 'Deployment Successful'
        }
        failure {
            echo 'Pipeline Failed'
        }
    }
}
