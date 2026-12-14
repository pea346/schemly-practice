
# Schemly

Predictive Analytics-Driven Construction Cost Forecasting and Budgeting System for Residential Architectural Project

## Project Overview

Schemly is a web-based decision-support system designed to assist architects in forecasting residential construction costs, evaluating project budgets, and comparing alternative design scenarios through predictive analytics.

## Technology Stack

- Frontend: React, JavaScript, Vite
- Backend: FastAPI, Python
- Database: PostgreSQL
- Database Connectivity: SQLAlchemy, Psycopg
- Predictive Analytics (Planned): pandas, scikit-learn
- Development Environment: Docker, Docker Compose
- Version Control: Git, GitHub

## Prerequisites

- Docker Desktop
- Docker Compose
- Git
- Visual Studio Code (recommended)

## Getting Started

1. Clone the repository.
2. Open the project folder.
3. Copy .env.example to .env.
4. Configure your local database password.
5. Run the following command:

   docker compose up -d --build

## Local Development URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- API Documentation: http://localhost:8000/docs
- Backend Health: http://localhost:8000/health
- Database Health: http://localhost:8000/health/database

## Project Structure

- frontend/ - React application
- backend/ - FastAPI application
- analytics/ - Planned machine learning development
- database/ - Planned database schema and migrations
- data/ - Local datasets excluded from Git
- docs/ - Development documentation

## Development Workflow

- main: Stable system version
- development: Integrated development version
- Feature branches: Individual development tasks

All feature branches should be reviewed before merging into development.

## Current Development Status

- [x] Development environment setup
- [x] Frontend initialization
- [x] Backend initialization
- [x] PostgreSQL initialization
- [x] Docker Compose configuration
- [x] System connectivity testing
- [x] Dependency version locking
- [ ] Database schema implementation
- [ ] User authentication
- [ ] Project management
- [ ] Material and cost references
- [ ] Predictive analytics
- [ ] Budget analysis
- [ ] What-if analysis
- [ ] Cost benchmarking
- [ ] Report generation
- [ ] System testing and deployment

## Data Privacy

Confidential construction records, database credentials, and local environment files must not be committed to GitHub.

## Documentation

- README.Docker.md
- docs/sop-manual.md
- docs/commit-manual.md
