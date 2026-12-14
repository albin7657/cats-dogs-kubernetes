PART 1(a) - COMPLETE CATS VS DOGS KUBERNETES PRACTICAL

This package creates the application from scratch because the practical question
assumes that the company already has an application but does not provide one.

FOLDER STRUCTURE
----------------
application/
  app.js
  package.json
  Dockerfile
  .dockerignore
  public/
    index.html
    style.css

kubernetes/
  cats-dogs-deployment.yaml
  cats-dogs-service.yaml
  commands.txt

TASKS COVERED
-------------
1. Kubernetes Deployment with 2 replicas
2. Kubernetes Service using NodePort
3. CPU and memory requests/limits
4. Scaling from 2 to 4 replicas
5. Rolling update from v1 to v2
6. Verification and browser accessibility

BEFORE KUBERNETES
-----------------
1. Install Node.js.
2. Install Docker Desktop.
3. Install Minikube and kubectl.
4. Create a Docker Hub account.
5. Replace YOUR_DOCKERHUB_USERNAME in the Kubernetes YAML.
6. Build and push v1 to Docker Hub.

IMPORTANT
---------
The Kubernetes cluster must be able to pull:
YOUR_DOCKERHUB_USERNAME/cats-dogs:v1
and later:
YOUR_DOCKERHUB_USERNAME/cats-dogs:v2

EXPECTED EVIDENCE
-----------------
- kubectl get pods showing 2 replicas
- kubectl get deployments
- kubectl get services
- kubectl get pods showing 4 replicas after scaling
- kubectl rollout status deployment/cats-dogs
- Browser showing the Cats vs Dogs application
- Browser showing v2 after rolling update
