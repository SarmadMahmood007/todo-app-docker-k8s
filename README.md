# 📝 Todo App — Containerized with Docker & Kubernetes

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

A full-stack **Todo List Application** containerized with Docker and deployed on Kubernetes. This project demonstrates modern DevOps practices including containerization, multi-container orchestration, persistent storage, and horizontal pod autoscaling.

---

## 📌 Table of Contents

- [What is this project?](#-what-is-this-project)
- [How does it help people?](#-how-does-it-help-people)
- [Application Architecture](#-application-architecture)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)
- [Prerequisites](#-prerequisites)
- [Task 1 — Docker Setup](#-task-1--docker-setup)
- [Task 2 — Docker Compose](#-task-2--docker-compose)
- [Task 3 — Kubernetes Deployment](#-task-3--kubernetes-deployment)
- [Task 4 — Persistent Storage](#-task-4--persistent-storage)
- [Task 5 — Application Scaling](#-task-5--application-scaling-hpa)
- [API Endpoints](#-api-endpoints)
- [Troubleshooting](#-troubleshooting)

---

## 🌟 What is this project?

This is a **production-ready Todo List application** that teaches and demonstrates how modern web applications are built, containerized, and deployed at scale. The app itself is simple — you can add tasks, mark them complete, and delete them. But the **real value** is in how it is deployed:

- Every service runs in its own **Docker container** — isolated, portable, and reproducible
- All three services start together with a **single command** using Docker Compose
- The app is deployed on **Kubernetes** with automatic scaling, self-healing, and load balancing
- MongoDB data is stored on a **Persistent Volume** so nothing is lost if a container crashes

---

## 💡 How does it help people?

### For Students & Beginners
- Learn how to **containerize** a real application from scratch
- Understand how **frontend, backend, and database** services communicate in containers
- See exactly how **Kubernetes YAML files** are structured and what each field means
- Step-by-step example of **DevOps best practices** used in real companies

### For Developers
- Ready-to-use **template** for containerizing any Node.js + React + MongoDB app
- Shows how to handle **environment variables** securely across services
- Demonstrates **multi-stage Docker builds** to keep image sizes small (62MB frontend!)
- Example of **health checks**, **readiness probes**, and **liveness probes** in K8s

### For DevOps Engineers
- Complete example of **Horizontal Pod Autoscaling** with CPU-based triggers
- Shows how to configure **Persistent Volumes** for stateful workloads in K8s
- Demonstrates **ConfigMaps** for centralized configuration management
- Example of **NodePort vs ClusterIP** service types and when to use each

---

## 🏗️ Application Architecture

```
┌─────────────────────────────────────────────────────┐
│                    User Browser                      │
└──────────────────────┬──────────────────────────────┘
                       │
              Port 3000 (Docker)
              Port 30080 (Kubernetes)
                       │
┌──────────────────────▼──────────────────────────────┐
│         🖥️  Frontend Service                         │
│              React 18 + Nginx Alpine                 │
│         todo-frontend container (Port 80)            │
│         3 Kubernetes replicas                        │
└──────────────────────┬──────────────────────────────┘
                       │
                  Port 5000 /api/*
                       │
┌──────────────────────▼──────────────────────────────┐
│         ⚙️  Backend Service                          │
│              Node.js 18 + Express 4                  │
│         todo-backend container (Port 5000)           │
│         3 Kubernetes replicas                        │
└──────────────────────┬──────────────────────────────┘
                       │
                  Port 27017
                       │
┌──────────────────────▼──────────────────────────────┐
│         🗄️  Database Service                         │
│              MongoDB 6.0                             │
│         todo-mongo container (Port 27017)            │
│         Persistent Volume: 1Gi storage               │
└─────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
todo-app/
├── frontend/
│   ├── public/index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── backend/
│   ├── src/server.js
│   ├── Dockerfile
│   ├── package.json
│   └── .env.example
├── k8s/
│   ├── 00-namespace.yaml
│   ├── 01-mongo-pv-pvc.yaml
│   ├── 02-mongo-deployment.yaml
│   ├── 03-backend-deployment.yaml
│   ├── 04-frontend-deployment.yaml
│   ├── 05-hpa.yaml
│   └── 06-configmap.yaml
├── screenshots/
├── docker-compose.yml
└── README.md
```

---

## 🛠️ Technologies Used

| Technology | Version | Role |
|------------|---------|------|
| Docker | Latest | Containerize each service |
| Docker Compose | v3.8 | Run all services locally together |
| Kubernetes | v1.35.1 | Production-grade container orchestration |
| Minikube | v1.38.1 | Local Kubernetes cluster |
| React | v18.2.0 | Frontend UI |
| Node.js / Express | v18 / v4.18 | REST API backend |
| MongoDB | v6.0 | NoSQL database |
| Nginx | Alpine | Serve React app + reverse proxy |

---

## ✅ Prerequisites

### For Docker (Task 1 & 2)
- [Docker Desktop](https://www.docker.com/products/docker-desktop) — check with `docker --version`
- [Git](https://git-scm.com/downloads) — check with `git --version`

### For Kubernetes (Task 3, 4, 5)
- [Minikube](https://minikube.sigs.k8s.io/docs/start) — check with `minikube version`
- [kubectl](https://kubernetes.io/docs/tasks/tools) — check with `kubectl version --client`

### System Requirements
- RAM: 4GB minimum (8GB recommended)
- CPU: 2 cores minimum
- Disk: 10GB free space

---

## 🐳 Task 1 — Docker Setup

Build and run each service as an individual container.

### Step 1: Clone the repository
```bash
git clone https://github.com/SarmadMahmood007/todo-app-docker-k8s.git
cd todo-app-docker-k8s
```

### Step 2: Build and run backend
```bash
cd backend
docker build -t todo-backend:latest .
docker run -d --name todo-backend -p 5000:5000 -e MONGO_URI=mongodb://host.docker.internal:27017/tododb todo-backend:latest
```

### Step 3: Build and run frontend
```bash
cd ../frontend
docker build -t todo-frontend:latest .
docker run -d --name todo-frontend -p 3000:80 todo-frontend:latest
```

### Step 4: Verify
```bash
docker ps
```

### Step 5: Test
- Frontend: http://localhost:3000
- API Health: http://localhost:5000/health

### Cleanup
```bash
docker rm -f todo-frontend todo-backend
```

---

## 🐙 Task 2 — Docker Compose

Run all 3 services together with one command.

### Start all services
```bash
docker-compose up --build -d
```

### Verify all 3 are running
```bash
docker-compose ps
```

### View logs
```bash
docker-compose logs -f
```

### Open app
Visit: **http://localhost:3000**

### Stop all services
```bash
docker-compose down
```

---

## ☸️ Task 3 — Kubernetes Deployment

Deploy the app on Kubernetes with 3 replicas per service.

### Step 1: Start Minikube
```bash
minikube start --driver=docker
minikube addons enable metrics-server
```

### Step 2: Point Docker to Minikube (run every new terminal)
```powershell
# Windows PowerShell
minikube docker-env | Invoke-Expression

# Linux / macOS
eval $(minikube docker-env)
```

### Step 3: Build images inside Minikube
```bash
docker build -t todo-backend:latest ./backend
docker build -t todo-frontend:latest ./frontend
```

### Step 4: Deploy everything
```bash
kubectl apply -f k8s/
```

### Step 5: Check pods are running
```bash
kubectl get pods -n todo-app -w
```

### Step 6: Check services
```bash
kubectl get services -n todo-app
```

### Step 7: Open the app
```bash
minikube service frontend-service -n todo-app
```

### Useful commands
```bash
kubectl get all -n todo-app                          # View everything
kubectl logs <pod-name> -n todo-app                  # View pod logs
kubectl describe pod <pod-name> -n todo-app          # Debug a pod
kubectl delete -f k8s/                               # Remove everything
minikube dashboard                                   # Visual UI
```

---

## 💾 Task 4 — Persistent Storage

MongoDB uses a PV + PVC so data survives pod restarts.

### Verify storage
```bash
kubectl get pv,pvc -n todo-app
```
Both must show **Bound** status.

### Test persistence
```bash
# Delete MongoDB pod (Kubernetes recreates it automatically)
kubectl delete pod -l app=mongo -n todo-app

# Your todos are still there after pod restarts!
```

---

## 📈 Task 5 — Application Scaling (HPA)

Automatically scale pods based on CPU usage.

| Setting | Value |
|---------|-------|
| Minimum Pods | 2 |
| Maximum Pods | 5 |
| CPU Target | 70% |

### Check HPA
```bash
kubectl get hpa -n todo-app
```

### Manual scaling
```bash
kubectl scale deployment backend-deployment --replicas=4 -n todo-app
```

### Simulate load to trigger autoscaling
```bash
kubectl run load-generator --image=busybox --restart=Never -n todo-app -- /bin/sh -c "while sleep 0.01; do wget -q -O- http://backend-service:5000/api/todos; done"

# Watch it scale
kubectl get hpa -n todo-app -w

# Stop load test
kubectl delete pod load-generator -n todo-app
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create a todo — body: `{"text": "My task"}` |
| PUT | `/api/todos/:id` | Update a todo — body: `{"completed": true}` |
| DELETE | `/api/todos/:id` | Delete a todo |

---

## 🔧 Troubleshooting

**`Cannot find module 'ajv'` during frontend build**
```bash
docker build --no-cache -t todo-frontend:latest ./frontend
```

**`ImagePullBackOff` in Kubernetes**
```powershell
# Re-run this, then rebuild images
minikube docker-env | Invoke-Expression
docker build -t todo-backend:latest ./backend
docker build -t todo-frontend:latest ./frontend
```

**HPA shows `<unknown>/70%`**
```bash
minikube addons enable metrics-server
# Wait 2-3 minutes
```

**Minikube won't start**
```bash
# Open Docker Desktop first, then:
minikube delete
minikube start --driver=docker
```

---

## 👤 Author

**Sarmad Mahmood**
- GitHub: [@SarmadMahmood007](https://github.com/SarmadMahmood007)

---

> ⭐ Star this repo if it helped you learn Docker and Kubernetes!
