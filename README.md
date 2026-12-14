# Blog Application

A full-stack blogging platform built with **Spring Boot, React and MySQL**.

The goal of this project is to build a complete web application while getting hands-on experience with REST APIs, backend architecture, database integration and frontend development.

## Tech Stack

**Backend**
- Java
- Spring Boot
- Spring Data JPA / Hibernate
- MySQL
- Maven
- Lombok

**Frontend**
- React
- JavaScript
- HTML & CSS

## Project Structure

```text
Blog-Application/
│
├── src/
│   └── main/
│       ├── java/
│       └── resources/
│
├── frontend/
│   └── BlogFront-end/
│
├── pom.xml
└── README.md
```

## Getting Started

### Prerequisites

- Java (compatible with the configured Spring Boot version)
- Maven
- MySQL
- Node.js and npm

### 1. Clone the repository

```bash
git clone https://github.com/apoorv-gthub/Blog-Application.git
cd Blog-Application
```

### 2. Configure the database

Create a MySQL database and configure your database credentials in:

`src/main/resources/application.properties`

Keep credentials in environment variables rather than committing passwords to GitHub.

### 3. Run the backend

```bash
./mvnw spring-boot:run
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

### 4. Run the frontend

Open another terminal:

```bash
cd frontend/BlogFront-end
npm install
npm run dev
```

## Development Goals

This project is being developed as a practical exercise in full-stack application development.

Areas of continued development include:

- Authentication and authorization
- Blog management and content organization
- API validation and exception handling
- Responsive frontend experience
- Automated testing
- Deployment and production configuration

## What I'm Learning

- Building RESTful APIs using Spring Boot.
- Connecting React applications to backend services.
- Managing relational data using JPA and MySQL.
- Structuring a full-stack application.
- Debugging and integrating frontend and backend components.

## Author

**Apoorv Arvind Lambe**

[GitHub](https://github.com/apoorv-gthub) · [LinkedIn](https://www.linkedin.com/in/apoorv-lambe-91b21b31a)

---

*Built to learn, experiment and get better at building software.*
