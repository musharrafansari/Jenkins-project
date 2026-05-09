pipeline {

    agent any

    stages {

        stage('Clone') {
            steps {
                git(
                    branch : "dev",
                    url : "https://github.com/musharrafansari/Jenkins-project.git"
                )
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t nodejs-demo .'
            }
        }

        stage('Run Container') {
            steps {
                sh '''
                docker stop nodejs-demo-container || true
                docker rm nodejs-demo-container || true

                docker run -d \
                  --name nodejs-demo-container \
                  -p 3000:3000 \
                  nodejs-demo
                '''
            }
        }
    }
}
