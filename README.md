# Warsaw Beauty Salon Explorer

## Overview

Warsaw Beauty Salon Explorer is a full-stack web application that allows users to browse, search, filter, and edit beauty salon information in Warsaw.

The project was developed as part of the SumUp Accelerator Program Software Engineer Intern take-home assignment.

---

## Screenshots

### Hero Section & Filters

![Homepage Hero](screenshots/homepage1.png)

### Salon Listing Page

![Homepage Listing](screenshots/homepage2.png)

### Salon Detail Page

![Salon Details](screenshots/detailspage.png)

### Edit Salon Page

![Edit Salon](screenshots/editpage.png)

## Features

### Data Collection

- Collected 133 real beauty salon records from Booksy
- Extracted salon information using Python web scraping
- Stored data in CSV and SQLite database

### Backend API

- Get all salons
- Get salon details by ID
- Update salon information
- RESTful API built with Spring Boot and Kotlin

### Frontend

- Browse salons in a responsive grid
- Search salons by name
- Filter by district
- Filter by service type
- Filter by price range
- Sort by rating
- View salon details
- Edit salon information and save changes

---

## Technology Stack

### Backend

- Kotlin
- Spring Boot
- Spring Data JPA
- SQLite
- Gradle

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

### Data Collection

- Python
- Requests
- BeautifulSoup

---

## Project Structure

```text
backend/
frontend/
scripts/
README.md
```

---

## Running the Backend

```bash
cd backend
./gradlew bootRun
```

Backend will run on:

```text
http://localhost:8080
```

---

## Running the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on:

```text
http://localhost:3000
```

---

## API Endpoints

### Get all salons

```http
GET /salons
```

### Get salon details

```http
GET /salons/{id}
```

### Update salon

```http
PUT /salons/{id}
```

---

## Data Source

Data was collected from publicly available Booksy salon pages in Warsaw.

The scraper extracts:

- Name
- Address
- District
- Website
- Services
- Price Range
- Rating
- Review Count
- Image URL

---

## Handling Missing Data

Some records contained missing or incomplete fields. Data was cleaned and validated before importing into the application database.

---

## Future Improvements

- Interactive map integration
- Advanced filtering options
- User accounts and favorites
- PostgreSQL deployment
- Automated data refresh pipeline
- Support for additional Polish cities

---
