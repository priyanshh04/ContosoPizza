
# 🍕 Contoso Pizza Management System

A full-stack pizza management application built using ASP.NET Core Web API, C#, Entity Framework Core, and SQL Server LocalDB, with a responsive frontend developed using HTML, CSS, and JavaScript.

The application provides a user-friendly dashboard for managing pizza records through RESTful API operations with persistent database storage.

---

## Features

- Interactive and responsive management dashboard
- Add, view, update, and delete pizza records
- Real-time pizza search and filtering
- Gluten-free pizza classification
- Dynamic dashboard statistics
- RESTful API using ASP.NET Core controllers
- Persistent database storage using SQL Server LocalDB
- Entity Framework Core ORM integration
- Asynchronous database operations
- Dependency injection
- Server-side input validation
- Automatic database migrations
- OpenAPI documentation
- HTTP request testing through Visual Studio

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| C# | Backend programming |
| .NET 10 | Application framework |
| ASP.NET Core Web API | REST API development |
| Entity Framework Core 10 | Object-relational mapping |
| SQL Server LocalDB | Database management |
| LINQ | Database queries |
| HTML5 | Frontend structure |
| CSS3 | Frontend styling |
| JavaScript | Frontend functionality |
| Fetch API | Client-server communication |
| JSON | Data exchange |
| Visual Studio 2026 | Development environment |
| SSMS | Database administration |

---

## System Architecture

The application follows a layered architecture that separates the presentation, business logic, and data access layers.

```text
Frontend Dashboard
  (HTML, CSS, JavaScript)
            |
            v
       HTTP / JSON
            |
            v
   ASP.NET Core Web API
     (PizzaController)
            |
            v
       Service Layer
      (PizzaService)
            |
            v
   Entity Framework Core
      (PizzaContext)
            |
            v
    SQL Server LocalDB
      (ContosoPizzaDB)
```

---

## Project Structure

```text
ContosoPizza/
│
├── Controllers/
│   └── PizzaController.cs
│
├── Data/
│   └── PizzaContext.cs
│
├── Models/
│   └── Pizza.cs
│
├── Services/
│   └── PizzaService.cs
│
├── Migrations/
│   └── Database migration files
│
├── Properties/
│   └── launchSettings.json
│
├── wwwroot/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── appsettings.json
├── appsettings.Development.json
├── ContosoPizza.csproj
├── ContosoPizza.http
├── Program.cs
└── README.md
```

---

## API Endpoints

| HTTP Method | Endpoint | Description |
|-------------|----------|-------------|
| GET | `/pizza` | Retrieve all pizzas |
| GET | `/pizza/{id}` | Retrieve a pizza by ID |
| POST | `/pizza` | Create a new pizza |
| PUT | `/pizza/{id}` | Update an existing pizza |
| DELETE | `/pizza/{id}` | Delete a pizza |
| GET | `/openapi/v1.json` | Retrieve OpenAPI documentation in development |

### HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 OK | Successful retrieval |
| 201 Created | Pizza created successfully |
| 204 No Content | Successful update or deletion |
| 400 Bad Request | Invalid request data |
| 404 Not Found | Pizza not found |

---

## Database Schema

**Database:** ContosoPizzaDB

**Table:** dbo.Pizzas

| Column | Data Type | Constraint |
|--------|-----------|------------|
| Id | INT | Primary Key, Identity |
| Name | NVARCHAR(100) | NOT NULL |
| IsGlutenFree | BIT | NOT NULL |

### Initial Records

| Id | Name | IsGlutenFree |
|----|------|--------------|
| 1 | Classic Italian | False |
| 2 | Veggie | True |

Entity Framework Core manages database schema creation, migrations, and data persistence.

---

## Getting Started

### Prerequisites

Ensure the following software is installed:

- Visual Studio 2026
- .NET 10 SDK
- ASP.NET and web development workload
- SQL Server LocalDB
- SQL Server Management Studio (optional)

### 1. Open the Project

Open `ContosoPizza.csproj` in Visual Studio.

### 2. Restore Dependencies

Restore the NuGet packages using Visual Studio or execute:

```bash
dotnet restore
```

The project uses the following major NuGet packages:

- Microsoft.EntityFrameworkCore.SqlServer
- Microsoft.EntityFrameworkCore.Tools
- Microsoft.EntityFrameworkCore.Design
- Microsoft.AspNetCore.OpenApi

### 3. Configure the Database

Ensure that `appsettings.json` contains the following connection string:

```json
{
  "ConnectionStrings": {
    "PizzaConnection": "Server=(localdb)\\MSSQLLocalDB;Database=ContosoPizzaDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

This connection string uses Windows Authentication and is intended for local development.

### 4. Apply Database Migrations

Navigate to:

Tools → NuGet Package Manager → Package Manager Console

If migration files already exist, execute:

```powershell
Update-Database
```

If no migration files exist, execute:

```powershell
Add-Migration InitialCreate
Update-Database
```

### 5. Build and Run

Build the project using:

```bash
dotnet build
```

Press `F5` in Visual Studio to launch the application.

Alternatively, execute:

```bash
dotnet run
```

---

## Application URLs

| Resource | URL |
|----------|-----|
| Management Dashboard | http://localhost:5097 |
| Pizza REST API | http://localhost:5097/pizza |
| Individual Pizza | http://localhost:5097/pizza/1 |
| OpenAPI Documentation | http://localhost:5097/openapi/v1.json |

The application port may vary depending on the launch configuration.

---

## Sample API Requests

### Retrieve All Pizzas

```http
GET /pizza
```

Sample response:

```json
[
  {
    "id": 1,
    "name": "Classic Italian",
    "isGlutenFree": false
  },
  {
    "id": 2,
    "name": "Veggie",
    "isGlutenFree": true
  }
]
```

### Create a Pizza

```http
POST /pizza
Content-Type: application/json
```

```json
{
  "name": "Farmhouse Pizza",
  "isGlutenFree": false
}
```

### Update a Pizza

```http
PUT /pizza/3
Content-Type: application/json
```

```json
{
  "id": 3,
  "name": "Cheese Burst Pizza",
  "isGlutenFree": true
}
```

### Delete a Pizza

```http
DELETE /pizza/3
```

Replace the example ID with the actual ID returned when creating a pizza.

All API operations can also be tested using the `ContosoPizza.http` file directly within Visual Studio.

---

## Application Workflow

1. The user interacts with the management dashboard.
2. JavaScript sends an HTTP request using the Fetch API.
3. The ASP.NET Core controller receives the request.
4. The service layer processes the requested operation.
5. Entity Framework Core communicates with SQL Server.
6. The database operation is performed.
7. The API returns an HTTP response.
8. The dashboard refreshes with the updated records.

---

## Key Concepts Implemented

- Object-Oriented Programming (OOP)
- RESTful API Architecture
- CRUD Operations
- Dependency Injection
- Separation of Concerns
- Object-Relational Mapping (ORM)
- Language Integrated Query (LINQ)
- Asynchronous Programming
- Database Migrations
- Data Persistence
- Client-Server Architecture
- HTTP Request and Response Handling
- JSON Serialization
- Responsive Web Design

---

## Future Enhancements

- User authentication and authorization
- Role-based access control
- Pizza pricing and category management
- Customer and order management
- Shopping cart functionality
- Sales analytics dashboard
- Pagination and advanced filtering
- Unit and integration testing
- Docker containerization
- Azure cloud deployment

---

## Learning Reference

This project is based on the Microsoft Learn module:

[Create a web API with ASP.NET Core controllers](https://learn.microsoft.com/en-us/training/modules/build-web-api-aspnet-core/)

The original tutorial has been extended with:

- SQL Server database integration
- Entity Framework Core
- Persistent CRUD operations
- Asynchronous service methods
- Dependency injection
- Interactive frontend dashboard

---

## Author

**Priyansh Gangwar**

- GitHub: [priyanshh04](https://github.com/priyanshh04)
- LinkedIn: [Priyansh Gangwar](https://www.linkedin.com/in/priyansh-gangwar-955793307/)

---

Developed as a hands-on project to demonstrate full-stack application development using C#, ASP.NET Core, Entity Framework Core, SQL Server, and modern web technologies.
