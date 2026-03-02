# MyHeart — SOA Healthcare Management System

MyHeart is an enterprise-grade, distributed hospital management system built using a Microservices (Service-Oriented) Architecture. It is designed to handle all aspects of hospital administration securely, scalably, and efficiently, using the **Database-per-Service** pattern.

## System Architecture

The project consists of an API Gateway, an Identity Provider, 8 autonomous business microservices, and a modern Single Page Application (SPA) frontend.

### Core Microservices

*   **API Gateway (Kong)**: Single entry point handling TLS and routing for all external traffic.
*   **Auth Service (Keycloak)**: Identity management, JWT issuance, and RBAC securing the zero-trust interior.
*   **Patient Service (Java / Spring Boot)**: Master data for patient profiles and demographics mapped to PostgreSQL.
*   **Appointment Service (Node.js / Express)**: Scheduling engine managing doctor time slots mapped to PostgreSQL.
*   **Medical Record Service (Python / FastAPI)**: Central clinical repository using PostgreSQL, MongoDB, and MinIO for DICOM files.
*   **Billing Service (Java / Spring Boot)**: Invoicing and payments using the Outbox pattern.
*   **Pharmacy Service (Python / FastAPI)**: Electronic prescriptions and medication inventory tracking.
*   **Laboratory Service (Python / FastAPI)**: Lab test orders and results mapped to MongoDB and MinIO.
*   **Doctor & Staff Service (Java / Spring Boot)**: Medical staff schedules and specializations.
*   **Notification Service (Node.js)**: Asynchronous event-driven communications hub via RabbitMQ.

### Frontend Application

The user interface for hospital staff is located in the `frontend/` directory.
It is built with **React 18**, **TypeScript**, and **Vite**, and styled with a custom high-performance Vanilla CSS Design System featuring a native Dark Mode.

## Inter-Service Communication

To guarantee high performance and avoid tight coupling, services communicate via three distinct patterns:
1.  **REST over HTTP**: Standard asynchronous data retrieval when immediate validation is required.
2.  **gRPC with Protobuf**: High-frequency internal calls (e.g., JWT token validation via Keycloak) and large binary transfers.
3.  **RabbitMQ (AMQP)**: Asynchronous event messaging for fire-and-forget flows (e.g., triggering patient notifications upon appointment creation).

## Getting Started

### Prerequisites
*   [Docker](https://docs.docker.com/get-docker/) & Docker Compose

### Running the System Locally

The entire system, including all databases (PostgreSQL, MongoDB, Redis), message brokers (RabbitMQ), infrastructure (MinIO, Keycloak, Kong), and custom application containers can be spun up with a single command:

```bash
docker compose up --build -d
```

### Accessing the Applications

Once the containers are healthy:
*   **Frontend Dashboard**: `http://localhost:5173`
*   **API Gateway**: `http://localhost:8000`

## Documentation Repository

For a deeper dive into the technical details, please reference these accompanying architecture reports in the repository root:
*   `MyHeart_Architecture_Reference.md`
*   `Global_Architecture_Report.md`
*   `Frontend_Implementation_Report.md`
