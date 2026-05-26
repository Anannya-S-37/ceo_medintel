# MedIntel CEO Profit Command Center

A student-friendly hospital CEO intelligence prototype focused only on profit, investment, revenue risk, and executive decisions.

## What it shows

- Executive KPIs: revenue, net profit, profit margin, revenue at risk
- Ambulance revenue included in total hospital revenue
- Hospital-wide patient satisfaction
- Clickable 20-department profit heatmap, including General Consultation
- Department CEO dashboards with doctor satisfaction, doctor utilization, equipment utilization, OPD/IPD/emergency flow, and today-at-a-glance metrics
- Functional quick navigation bar
- Four-branch CEO performance view with branch switching
- Revenue, cost, and profit trend
- Next-quarter forecast scenarios
- Equipment ROI and capital purchase recommendations
- Regulatory and risk log
- New initiative tracker
- Market share by service line
- CEO threshold alerts when operational or financial metrics go wrong
- AI-style CEO action alerts
- Apache Airflow Docker demo for the patient-flow pipeline graph

## Run it

Open `index.html` in a browser. The prototype has no paid services, no hospital APIs, and no real patient data.

## Next upgrade path

1. Replace the embedded synthetic data in `app.js` with CSV output from Synthea.
2. Load data into PostgreSQL tables for departments, admissions, claims, doctors, equipment, and procedures.
3. Add a FastAPI endpoint layer for dashboard metrics.
4. Rebuild the UI as a Next.js app with TailwindCSS, shadcn/ui, and Recharts.
5. Add forecasting with scikit-learn or Prophet and expose recommendations through an AI CEO co-pilot.

## Airflow pipeline demo

The Airflow stack lives in `airflow/`.

```powershell
cd C:\Users\LENOVO\Documents\ceo_medintel\airflow
docker compose up -d
```

Open [http://localhost:8080](http://localhost:8080) and log in with `admin` / `admin`.

The DAG `medintel_patient_flow_realtime_demo` shows this graph:

```text
01_intake_registration_triage
  -> 02_clinical_opd_ipd_emergency
  -> 03_billing_claims_payments
  -> 04_warehouse_postgres_star_schema
  -> 05_ceo_kpis_dashboard_refresh
```

Use Airflow's Graph view to show the pipeline visually.
