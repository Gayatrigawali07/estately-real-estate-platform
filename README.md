<div align="center">

# ESTATELY – AI-Powered Real Estate Management Platform

**Find Your Place. Define Your Lifestyle.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap 5](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![LocalStorage](https://img.shields.io/badge/Data-LocalStorage-234B91?style=for-the-badge)

*A luxury, responsive, frontend-only Real Estate Management Platform featuring public property discovery, simulated AI advisory tools, and three role-based enterprise dashboards.*

[![ESTATELY Homepage Banner](docs/screenshots/homepage.png)](docs/screenshots/homepage.png)

</div>

---

## Introduction & Project Overview

**ESTATELY – Premium Real Estate** is a complete frontend web application built exclusively with **HTML5, CSS3, Vanilla JavaScript (ES6+), Bootstrap 5, Bootstrap Icons, and LocalStorage**. Designed with a Royal Blue (`#234B91`), Deep Navy (`#18345F`), Luxury Ivory (`#FAF9F6`), Champagne Gold (`#C5A46D`), and Soft Lavender (`#EAE6F5`) design system, it simulates an end-to-end commercial real estate platform without any backend server or external database.

All application data is persisted in the browser using **15 relational JavaScript collections** in `LocalStorage` across 5 major Indian real estate corridors (**Mumbai, Pune, Bangalore, Hyderabad, and Nashik**).

> **Note on Live Demo:** This repository is a static frontend project. You can run it locally in seconds using any static HTTP server or deploy it directly via GitHub Pages.

---

## Key Features

- **11-Section Luxury Homepage:** Full-screen architectural hero, floating Buy/Rent search panel, statistics strip, featured properties, 6 visual property categories, value proposition cards, simulated AI tools, certified agents, testimonials, CTA, and newsletter footer.
- **Advanced Property Discovery:** Search by keyword/city/area; filter by Buy/Rent, property type, city, location, price range, bedrooms, bathrooms, furnishing, and status; sort by newest or price; toggle between **Grid** and **List** views with pagination.
- **Role-Based Dashboards:** Dedicated portals for **Customer**, **Agent**, and **Admin** with a Royal Blue sidebar, live LocalStorage statistics, CSS bar charts, Bootstrap confirmation modals, and toast notifications.
- **Complete CRUD & Workflows:** Create, read, update, and delete properties, categories, locations, amenities, users, enquiries, site visits, bookings, demo payments, and reviews.
- **Simulated Frontend Intelligence:** Smart Property Recommendations, Interactive Property Price Estimator, and Smart Property Matching implemented with deterministic JavaScript heuristics (no external AI/ML APIs).

---

## Application Screenshot Gallery

### Public Website

| Homepage | Property Listings | Property Details |
| :---: | :---: | :---: |
| ![Homepage](docs/screenshots/homepage.png) | ![Property Listings](docs/screenshots/property-listings.png) | ![Property Details](docs/screenshots/property-details.png) |

| About Us | Contact Us | Login (Split-Screen) | Registration |
| :---: | :---: | :---: | :---: |
| ![About Us](docs/screenshots/about.png) | ![Contact Us](docs/screenshots/contact.png) | ![Login](docs/screenshots/login.png) | ![Registration](docs/screenshots/registration.png) |

### Simulated AI Advisory Tools

| Smart Property Recommendations | Property Price Estimator |
| :---: | :---: |
| ![Smart Recommendations](docs/screenshots/smart-recommendations.png) | ![Price Estimator](docs/screenshots/price-estimator.png) |

### Customer & Agent Dashboards

| Customer Dashboard | Customer Favourites | Agent Dashboard |
| :---: | :---: | :---: |
| ![Customer Dashboard](docs/screenshots/customer-dashboard.png) | ![Customer Favourites](docs/screenshots/customer-favourites.png) | ![Agent Dashboard](docs/screenshots/agent-dashboard.png) |

| Agent Add Property | Agent Manage Properties |
| :---: | :---: |
| ![Add Property](docs/screenshots/add-property.png) | ![Manage Properties](docs/screenshots/manage-properties.png) |

### Admin Enterprise Dashboard

| Admin Overview | Manage Users | Manage Properties | Reports & Analytics |
| :---: | :---: | :---: | :---: |
| ![Admin Dashboard](docs/screenshots/admin-dashboard.png) | ![Admin Users](docs/screenshots/admin-users.png) | ![Admin Properties](docs/screenshots/admin-properties.png) | ![Analytics](docs/screenshots/analytics.png) |

### Mobile Responsive Views (`390×844`)

| Mobile Homepage | Mobile Property Listings |
| :---: | :---: |
| <img src="docs/screenshots/mobile-homepage.png" width="260" alt="Mobile Homepage"> | <img src="docs/screenshots/mobile-properties.png" width="260" alt="Mobile Listings"> |

---

## Modules Overview

- **Public Website:** `index.html`, `about.html`, `properties.html`, `property-details.html`, `contact.html`, `login.html`, `register.html`
- **Customer Dashboard (`user-dashboard.html`):** Overview with Recent Activities & Smart Picks, My Profile, Favourite Properties (`favourites.html`), My Enquiries (`enquiries.html`), My Site Visits (`site-visits.html`), My Bookings (`bookings.html`), Notifications.
- **Agent Dashboard (`agent-dashboard.html`):** Agent Overview with Portfolio CSS Chart, Agent Profile, Add New Property, Manage Properties (with search/status filter, Edit modal, Delete modal), Customer Enquiries (with Reply modal), Manage Site Visits, Manage Bookings, Notifications.
- **Admin Dashboard (`admin-dashboard.html`):** Admin Overview (8 live KPI cards, Quick Actions, CSS Bar Charts, Latest Properties, Recent Enquiries), Manage Users, Manage Agents, Manage Properties, Property Categories, Locations, Amenities, Enquiries, Site Visits, Bookings, Demo Payments, Reviews, Reports & Analytics, Website Settings (including Reset Demo Database).

See [docs/FEATURES.md](docs/FEATURES.md) for the complete module breakdown.

---

## Project Architecture & Data Model

### Folder Structure

```text
estately-real-estate-platform/
├── index.html
├── about.html
├── properties.html
├── property-details.html
├── contact.html
├── login.html
├── register.html
├── user-dashboard.html
├── agent-dashboard.html
├── admin-dashboard.html
├── favourites.html
├── enquiries.html
├── site-visits.html
├── bookings.html
├── .gitignore
├── README.md
├── css/
│   ├── style.css
│   ├── dashboard.css
│   └── responsive.css
├── js/
│   ├── data.js
│   ├── storage.js
│   ├── validation.js
│   ├── auth.js
│   ├── favourites.js
│   ├── properties.js
│   ├── search.js
│   ├── enquiries.js
│   ├── site-visits.js
│   ├── bookings.js
│   ├── ai-features.js
│   └── dashboard.js
├── images/
│   ├── property-apartment.jpg
│   ├── property-bedroom.jpg
│   ├── property-commercial.jpg
│   ├── property-house.jpg
│   ├── property-kitchen.jpg
│   ├── property-penthouse.jpg
│   ├── property-plot.svg
│   └── property-villa.jpg
└── docs/
    ├── FEATURES.md
    ├── DATA-MODEL.md
    ├── TESTING.md
    └── screenshots/
```

### 15 Logical Data Collections & Relationships

All entities are stored as JavaScript arrays in `LocalStorage` (prefixed with `estately_db_v1_`), **not** a SQL database:

`Roles` (1:M) → `Users` (1:0..1) → `Agents` (1:M) → `Properties` ← (M:1) `PropertyTypes` / `Locations`  
`Properties` (1:M) → `PropertyImages`, `PropertyAmenities` (M:M `Amenities`), `Favorites`, `Enquiries`, `SiteVisits`, `Bookings` (1:1 `Payments`), `Reviews`.

See [docs/DATA-MODEL.md](docs/DATA-MODEL.md) for the full schema and foreign-key mapping.

---

## Installation & Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Gayatrigawali07/estately-real-estate-platform.git
   cd estately-real-estate-platform
   ```
2. **Start a local static server** (Python, Node `serve`, or VS Code Live Server):
   ```bash
   python -m http.server 8090
   ```
3. **Open in your browser:**
   Navigate to `http://localhost:8090/index.html`.

---

## Demo Login Credentials

Use the **Quick Demo Role Login** buttons on `login.html` or enter these demonstration credentials:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@estately.in` | `Admin@123` |
| **Agent** | `agent@estately.in` | `Agent@123` |
| **Customer** | `customer@estately.in` | `Customer@123` |

---

## Testing & Security Limitations

- **Testing Report:** See [docs/TESTING.md](docs/TESTING.md) for executed browser tests across desktop (`1440×900`) and mobile (`390×844`) viewports, role logins, filters, and simulated AI tools.
- **Security Limitations:** Authentication, role checks, and demo payments are simulated on the client side using `LocalStorage` for demonstration purposes only and are **not secure for production use**.
- **AI Disclaimer:** Recommendation scores and price estimates are deterministic frontend calculations, not real machine learning models.

---

## Future Enhancements

- Connect to a REST/GraphQL backend (Node.js/PostgreSQL) with JWT authentication and server-side RBAC.
- Integrate real-time map clustering (Leaflet / Mapbox) and cloud image uploads.
- Add PDF brochure export and real payment gateway webhooks.

---

## Author

**Gayatri Gawali**  
GitHub: [@Gayatrigawali07](https://github.com/Gayatrigawali07)  
Repository: [estately-real-estate-platform](https://github.com/Gayatrigawali07/estately-real-estate-platform)
