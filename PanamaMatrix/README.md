# PanamaMatrix

A starter full-stack quantitative-pricing application built with Java 21, Spring Boot 3, React, and MySQL.

## Features
- Create and list option-pricing requests
- Black–Scholes European call/put pricing
- Delta and Gamma calculation
- Persist requests and results in MySQL
- React dashboard with a pricing form and history table
- REST API with validation, layered architecture, and Docker Compose

> This is an educational starter, not a production trading/risk system. Validate models, market conventions, numerical behavior, security, and operational controls before real-money use.

## Requirements
- Java 21+
- Maven 3.9+
- Node.js 20+
- Docker Desktop / Docker Engine (recommended for MySQL)

## Run with Docker (database)
From the project root:
```bash
docker compose up -d mysql
```

## Run backend
```bash
cd backend
mvn spring-boot:run
```
Backend: http://localhost:8080  
Health: http://localhost:8080/actuator/health

## Run frontend
In another terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173

## API
- `GET /api/pricings` — list recent pricing records
- `POST /api/pricings` — price and persist an option

Example:
```json
{
  "underlyingPrice": 100,
  "strikePrice": 100,
  "riskFreeRate": 0.05,
  "volatility": 0.2,
  "timeToMaturity": 1,
  "optionType": "CALL"
}
```

Rates and volatility are decimals (5% = `0.05`); time is in years. This starter assumes European options, continuous compounding, no dividends, and Black–Scholes assumptions.

## Configuration
Defaults are in `backend/src/main/resources/application.yml`. Override with environment variables:
- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`

For local development without Docker, install MySQL and create database `panamatrix`.

## Project layout
```text
PanamaMatrix/
├── backend/       # Spring Boot REST API
├── frontend/      # React + Vite UI
├── docker-compose.yml
└── README.md
```
