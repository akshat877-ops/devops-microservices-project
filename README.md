# DevOps Microservices Platform on AWS Kubernetes

A production-style cloud-native microservices application deployed on **AWS EC2 Kubernetes Cluster** using **Docker**, **Amazon ECR**, **NGINX Ingress**, and **GitHub Actions CI/CD**.

This project demonstrates a complete DevOps workflow including containerization, Kubernetes orchestration, automated deployments, cloud infrastructure, and production-ready documentation.

---

# Architecture

<p align="center">
<img src="architecture/architecture-diagram.png" width="900">
</p>

---

# Project Overview

This repository contains a complete end-to-end DevOps implementation of a microservices application.

The project showcases modern DevOps practices including:

- Docker containerization
- Amazon Elastic Container Registry (ECR)
- Kubernetes deployments
- NGINX Ingress Controller
- Horizontal Pod Autoscaling (HPA)
- GitHub Actions CI/CD
- AWS EC2 Infrastructure
- Production-ready documentation

---

# Features

- Containerized Backend (Node.js)
- Containerized Frontend (Vite + Nginx)
- Kubernetes Deployments
- Kubernetes Services
- NGINX Ingress
- Horizontal Pod Autoscaler
- Docker Images stored in Amazon ECR
- GitHub Actions CI/CD Pipeline
- Rolling Updates
- Production-ready Project Structure
- Complete Documentation
- AWS Cloud Deployment

---

# Technology Stack

| Category | Technology |
|-----------|------------|
| Cloud | AWS EC2 |
| Container Runtime | Docker |
| Container Registry | Amazon ECR |
| Orchestration | Kubernetes |
| Networking | Kubernetes Services |
| Ingress | NGINX Ingress Controller |
| Autoscaling | Horizontal Pod Autoscaler |
| CI/CD | GitHub Actions |
| Backend | Node.js |
| Frontend | Vite + Nginx |
| Version Control | Git & GitHub |

---
# Project Structure

```text
devops-microservices-project/
├── architecture/
├── backend/
├── frontend/
├── kubernetes/
├── docs/
├── screenshots/
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

---

# AWS Infrastructure

This project is deployed on AWS using:

- Amazon EC2
- Amazon ECR
- Private Docker Registry
- Ubuntu Linux
- Security Groups
- VPC Networking

---

# Kubernetes Deployment

The application is deployed using Kubernetes with:

- Backend Deployment
- Frontend Deployment
- Backend Service
- Frontend Service
- NGINX Ingress Controller
- Horizontal Pod Autoscaler

Deployment manifests are available in:

```
kubernetes/
```

---

# CI/CD Pipeline

The project includes GitHub Actions for automated deployment.

Pipeline stages include:

- Checkout Repository
- Build Docker Images
- Push Images to Amazon ECR
- Deploy Updated Images to Kubernetes

---

# Project Screenshots

## AWS EC2

![AWS](screenshots/aws-ec2.png)

---

## Kubernetes Cluster

![Kubernetes](screenshots/kubernetes-overview.png)

---

## Frontend Application

![Frontend](screenshots/frontend.png)

---

## Backend API

![Backend](screenshots/backend-api.png)

---

# Documentation

Detailed documentation is available in:

- docs/DEPLOYMENT.md
- docs/PROJECT_STRUCTURE.md
- docs/TROUBLESHOOTING.md

---

# Quick Start

Clone the repository

```bash
git clone https://github.com/akshat877-ops/devops-microservices-project.git
```

Go into the project

```bash
cd devops-microservices-project
```

Deploy Kubernetes resources

```bash
kubectl apply -f kubernetes/
```

---

# License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Akshat Joshi**

DevOps | Linux | Docker | Kubernetes | AWS | GitHub Actions
