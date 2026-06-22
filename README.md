# Student Management System

A full-stack Student Management System developed using **Angular 20**, **FastAPI**, and **MySQL**. The application allows users to perform CRUD (Create, Read, Update, Delete) operations on student records through a modern web interface.

---

## Features

* Add new students
* View all students
* Update student information
* Delete students
* REST API integration
* MySQL database support
* Responsive Angular frontend
* Swagger API documentation

---

## Technology Stack

| Technology | Purpose           |
| ---------- | ----------------- |
| Angular 20 | Frontend          |
| FastAPI    | Backend           |
| MySQL      | Database          |
| SQLAlchemy | ORM               |
| PyMySQL    | MySQL Connector   |
| TypeScript | Frontend Language |
| Python     | Backend Language  |

---

## Project Structure

```text
student-management/
│
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   └── app/
    │       ├── components/
    │       ├── services/
    │       ├── app.config.ts
    │       └── app.routes.ts
```

---

## Database Setup

Create the database:

```sql
CREATE DATABASE studentdb;
```

Use the database:

```sql
USE studentdb;
```

Create the table:

```sql
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    course VARCHAR(100) NOT NULL
);
```

---

## Backend Installation

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Environment

Windows:

```bash
venv\Scripts\activate
```

Linux/Mac:

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install fastapi uvicorn sqlalchemy pymysql python-multipart
```

### Run FastAPI Server

```bash
uvicorn main:app --reload
```

Backend URL:

```text
http://localhost:8000
```

Swagger Documentation:

```text
http://localhost:8000/docs
```

---

## Frontend Installation

Install dependencies:

```bash
npm install
```

Run Angular:

```bash
ng serve
```

Frontend URL:

```text
http://localhost:4200
```

---

## Database Configuration

Update the database connection:

```python
DATABASE_URL = "mysql+pymysql://root:password@localhost/studentdb"
```

If your password contains special characters:

```python
DATABASE_URL = "mysql+pymysql://root:password%402025@localhost/studentdb"
```

---

## API Endpoints

| Method | Endpoint       | Description      |
| ------ | -------------- | ---------------- |
| GET    | /students      | Get all students |
| POST   | /students      | Add a student    |
| PUT    | /students/{id} | Update a student |
| DELETE | /students/{id} | Delete a student |

---

## Example Request

### Add Student

```json
{
    "name": "John",
    "email": "john@example.com",
    "course": "Angular"
}
```

---

## CORS Configuration

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## API Documentation

FastAPI automatically generates Swagger documentation.

Open:

```text
http://localhost:8000/docs
```

---

## Future Enhancements

* JWT Authentication
* Search functionality
* Pagination
* Dashboard
* Export to Excel/PDF
* Role-based access
* Docker deployment
* Cloud deployment
