# ESTATELY – AI-Powered Real Estate Management Platform

> **Find Your Place. Define Your Lifestyle.**

A luxury, responsive, frontend-only Real Estate Management Platform built with **HTML5, CSS3, Vanilla JavaScript (ES6+), Bootstrap 5, Bootstrap Icons, and LocalStorage**. Designed with a Royal Blue, Luxury Ivory, Pure White, Champagne Gold, and Soft Lavender aesthetic, ESTATELY provides complete public property discovery, simulated AI advisory tools, and three role-based management dashboards (**Customer**, **Agent**, and **Admin**).

---

## Project Overview

ESTATELY simulates a full-stack commercial real estate platform entirely in the browser using **15 relational LocalStorage data collections** linked by IDs. Visitors can browse curated residential and commercial properties across Pune, Mumbai, Nashik, Bangalore, and Hyderabad, filter and sort listings in Grid or List view, estimate illustrative property values, and interact with role-specific portals for enquiries, site visits, bookings, and demo payments.

---

## Main Features

- **Luxury Public Website:** 11-section homepage with full-screen hero, floating Buy/Rent search panel, statistics strip, featured properties, 6 visual property categories, agent profiles, client testimonials, and newsletter subscription.
- **Advanced Search, Filtering & Sorting:** Search by keyword/city/location; filter by Buy/Rent, property type, city, location, min/max price, bedrooms, bathrooms, furnishing status, and availability; sort by newest, lowest price, or highest price; toggle between Grid and List views with pagination.
- **Interactive Property Details:** Multi-image gallery switcher, specifications, amenity chips, client reviews, advisor profile, inline Contact Agent form, Schedule Site Visit modal, Demo Booking modal, and Similar Properties.
- **Simulated AI Features (Frontend Heuristics):**
  - **Smart Property Recommendations:** Scores and ranks available properties by preferred city, property type, bedrooms, and budget.
  - **Interactive Property Price Estimator:** Calculates an illustrative market valuation, price range, and ₹/sq.ft rate based on location, property type, area, bedrooms, and furnishing status.
  - **Smart Property Matching:** Dynamically surfaces matching listings alongside active search filters.
- **Role-Based Dashboards & CRUD:**
  - **Customer Dashboard:** Overview with Recent Activities & Smart Picks, Profile editor, Favourites, Enquiries, Site Visits, Bookings, and Notifications.
  - **Agent Dashboard:** Overview with CSS portfolio chart, Advisor Profile, Add/Edit/Delete Properties (with Buy/Rent & amenities), live table search/filtering, Customer Enquiries (with reply modal), Site Visit status management, and Booking management.
  - **Admin Dashboard:** Enterprise overview with live LocalStorage metrics (Total Users, Agents, Properties, Available, Sold, Enquiries, Bookings, Demo Revenue), CSS bar charts, Quick Actions, User/Agent management, Property/Category/Location/Amenity CRUD, Enquiries, Site Visits, Bookings, Demo Payments, Reviews, Reports & Analytics, and Website Settings.

---

## Technology Stack

- **Markup & Styling:** HTML5, CSS3 (Custom Design System + Responsive Media Queries), Bootstrap 5.3, Bootstrap Icons 1.11
- **Fonts:** Playfair Display & Inter (Google Fonts)
- **Logic & State:** Vanilla JavaScript (ES6+), Browser `LocalStorage` (15 relational tables)

---

## Project Modules

| Module | Pages |
| :--- | :--- |
| **Public Website** | `index.html`, `about.html`, `properties.html`, `property-details.html`, `contact.html`, `login.html`, `register.html` |
| **Customer Portal** | `user-dashboard.html`, `favourites.html`, `enquiries.html`, `site-visits.html`, `bookings.html` |
| **Agent Portal** | `agent-dashboard.html` |
| **Admin Portal** | `admin-dashboard.html` |

### Logical Data Collections (`js/data.js` & `js/storage.js`)

`Roles`, `Users`, `Agents`, `Properties`, `PropertyTypes`, `PropertyImages`, `Locations`, `Amenities`, `PropertyAmenities`, `Favorites`, `Enquiries`, `SiteVisits`, `Bookings`, `Payments`, `Reviews` (plus `Notifications` and `WebsiteSettings`).

---

## Project Folder Structure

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
└── images/
    ├── property-apartment.jpg
    ├── property-bedroom.jpg
    ├── property-commercial.jpg
    ├── property-house.jpg
    ├── property-kitchen.jpg
    ├── property-penthouse.jpg
    ├── property-plot.svg
    └── property-villa.jpg
```

---

## Instructions to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Gayatrigawali07/estately-real-estate-platform.git
   cd estately-real-estate-platform
   ```
2. **Serve locally** (using Python, VS Code Live Server, or any static file server):
   ```bash
   python -m http.server 8090
   ```
3. Open `http://localhost:8090/index.html` in your browser.

---

## Demo Login Credentials

Use the quick **Demo Role Login** buttons on `login.html` or enter the following demonstration credentials:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@estately.in` | `Admin@123` |
| **Agent** | `agent@estately.in` | `Agent@123` |
| **Customer** | `customer@estately.in` | `Customer@123` |

---

## Screenshots

> Add your captured screenshots in a `screenshots/` folder (optional) and link them here, or preview the live pages locally:
- **Homepage & Hero Search:** `index.html`
- **Property Discovery (Grid/List & Filters):** `properties.html`
- **Property Details & Gallery:** `property-details.html?id=1`
- **Admin Enterprise Dashboard:** `admin-dashboard.html`

---

## Project Limitations

- **Frontend-Only Persistence:** All data is stored in the browser's `LocalStorage`. Clearing browser storage resets the data back to the initial seed dataset (or you can reset it from **Admin Dashboard → Website Settings → Reset Demo Database**).
- **Authentication Simulation:** Login, registration, and role-based route checks are implemented in client-side JavaScript for demonstration purposes only and are **not secure for production use**.
- **Simulated AI Features:** Smart Property Recommendations, Smart Matching, and the Property Price Estimator use deterministic JavaScript formulas and heuristics—not real machine learning or external AI APIs.
- **Demo Payments:** Payment statuses and transaction references are simulated for workflow demonstration only.
