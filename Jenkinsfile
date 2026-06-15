pipeline {
    agent any

    environment {
        DOCKER_USER = "ashish8791"
        FRONTEND_IMAGE = "foodies-myapp"
        BACKEND_IMAGE = "foodies-backapp"
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build MyApp') {
            steps {
                dir('myapp') {
                    sh 'npm install'
                    sh 'npm run build'
                }
            }
        }

        stage('Build BackApp') {
            steps {
                dir('backapp') {
                    sh 'npm install'
                }
            }
        }

        stage('Docker Build') {
            steps {
                sh """
                    docker build -t ${DOCKER_USER}/${FRONTEND_IMAGE}:${BUILD_NUMBER} ./myapp
                    docker build -t ${DOCKER_USER}/${BACKEND_IMAGE}:${BUILD_NUMBER} ./backapp
                """
            }
        }

        stage('Docker Login') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-creds',
                        usernameVariable: 'USERNAME',
                        passwordVariable: 'PASSWORD'
                    )
                ]) {
                    sh '''
                        echo $PASSWORD | docker login -u $USERNAME --password-stdin
                    '''
                }
            }
        }
        stage('Docker Build') {
           steps {
              sh "docker build -t ashish8791/foodies-myapp:${BUILD_NUMBER} ./myapp"
              sh "docker build -t ashish8791/foodies-backapp:${BUILD_NUMBER} ./backapp"
            }
         }

        stage('Push Images') {
            steps {
                sh """
                    docker push ${DOCKER_USER}/${FRONTEND_IMAGE}:${BUILD_NUMBER}
                    docker push ${DOCKER_USER}/${BACKEND_IMAGE}:${BUILD_NUMBER}
                """
            }
        }

        stage('Deploy To Kubernetes') {
            steps {
                sh """
                    kubectl apply -f k8s/

                    kubectl set image deployment/foodies-myapp \
                    myapp=${DOCKER_USER}/${FRONTEND_IMAGE}:${BUILD_NUMBER}

                    kubectl set image deployment/foodies-backapp \
                    backapp=${DOCKER_USER}/${BACKEND_IMAGE}:${BUILD_NUMBER}
                """
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    kubectl rollout status deployment/foodies-myapp
                    kubectl rollout status deployment/foodies-backapp
                '''
            }
        }
    }

    post {
        always {
            cleanWs()
        }
    }
}