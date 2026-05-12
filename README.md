# OpenFinance Control Center

OpenFinance Control Center is a frontend-only Angular fintech lab that simulates an internal open finance operations platform.

The app helps analysts monitor connected customers, bank accounts, transactions, cashflow, consent health, risk alerts and executive reports using professional mock data and an API-ready architecture.

## Purpose

This project was built as an Angular learning and portfolio lab focused on fintech concepts beyond traditional market data.

It reinforces:

- Angular standalone architecture
- Feature-based structure
- Signals and computed state
- Guards and fake authentication
- Role-based routing foundation
- HTTP interceptor setup
- Mock data services
- API mode preparation
- Enterprise-style SCSS
- Fintech dashboards and operational workflows

## Main Features

- Fake login with demo users
- Protected layout with sidebar and topbar
- Dashboard with financial indicators
- Customer intelligence workspace
- Customer detail page
- Connected bank accounts module
- Transaction monitoring module
- Cashflow analysis
- Risk Center
- Consent Center
- Executive reports workspace
- Mock / sandbox API mode configuration

## Demo Users

```txt
admin@openfinance.test / admin123
analyst@openfinance.test / analyst123
risk@openfinance.test / risk123
```


## Tech Stack
-Angular
-TypeScript
-SCSS
-Standalone components
-Angular Router
-Signals
-Computed signals
-HttpClient
-Functional guards
-Functional interceptor
-localStorage
-Mock data services

## Project Structure

src/app/
  core/
    auth/
    guards/
    interceptors/
    mocks/
    models/
    services/
  features/
    accounts/
    auth/
    cashflow/
    consents/
    customers/
    dashboard/
    reports/
    risk/
    transactions/
  layout/
    shell/
  shared/

## Api Mode
The project includes an API mode configuration:

apiMode: 'mock' | 'sandbox'

Current default mode:

apiMode: 'mock'

The dashboard service already uses this mode to decide between mock data and a sandbox-ready API service.

DashboardPage
  ↓
DashboardService
  ↓
OpenFinanceApiService or mock data

## Main Routes
/login
/dashboard
/customers
/customers/:id
/accounts
/transactions
/cashflow
/risk
/consents
/reports

## How to Run

Install dependencies:

npm install

Run local development server:

ng serve -o

Open:

http://localhost:4200
Build
ng build

Fintech Concepts Practiced
Open Finance
Customer consent
Data scopes
Connected accounts
Transactions
Cashflow
Financial score
Risk monitoring
Flagged transactions
Consent expiration
Executive reporting
Angular Concepts Practiced
Standalone components
Routing
Protected routes
Signals
Computed state
Services
Models
Mocks
Interceptors
Guards
Layout composition
Component-level SCSS
Responsive UI
Status

Version 1 completed as a frontend-only Angular fintech lab.


---

