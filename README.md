# Uptime Monitor

A cloud-based website monitoring application designed to track website availability, response times, and operational status using AWS serverless infrastructure.

## Features

- Website availability monitoring
- Response time tracking
- Website status management (Active/Inactive)
- Automated monitoring using scheduled AWS Lambda invocations
- PostgreSQL database integration
- REST API integration

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | Node.js, Express |
| Database | PostgreSQL, AWS RDS |
| Cloud Services | AWS Lambda, API Gateway |
| Scheduling | Amazon EventBridge |

## System Architecture

The application uses AWS Lambda to perform website availability checks, API Gateway to handle API requests, PostgreSQL to store monitoring data, and EventBridge to schedule automated monitoring tasks.

## Screenshots

### Dashboard
![Dashboard](screenshots/Dashboard.png)

### Login
![Login](screenshots/MainPage.png)

## Getting Started

To run this project locally:

1. Clone or fork the repository.
2. Navigate to the project directory.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure the required environment variables and AWS services.
5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the localhost URL displayed in the terminal.

## Deployment Status

The live AWS deployment is currently inactive due to cloud hosting costs. The repository remains publicly available for review, cloning, forking, and independent deployment.

The frontend can be started locally, but full monitoring functionality requires an active backend, database, and configured AWS services.
