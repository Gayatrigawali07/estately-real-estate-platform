# ESTATELY – Platform Features & Module Reference

**ESTATELY – Premium Real Estate** is a frontend-only real estate management platform built with HTML5, CSS3, Vanilla JavaScript (ES6+), Bootstrap 5, Bootstrap Icons, and `LocalStorage`.

---

## 1. Public Website Modules

| Module | File | Key Capabilities |
| :--- | :--- | :--- |
| **Home Page** | `index.html` | Full-screen luxury hero, floating Buy/Rent search panel, platform statistics strip, featured property cards, 6 property category cards, Value Proposition grid, Simulated AI Smart Recommendations & Price Estimator, Certified Agents showcase, Testimonials, CTA, and Newsletter Footer. |
| **Property Discovery** | `properties.html` | Keyword search, multi-criteria left filter panel (Buy/Rent, Property Type, City, Location, Min/Max Price, Bedrooms, Bathrooms, Furnishing, Status), Grid/List view toggle, sorting (Newest, Price Low-High, Price High-Low), Smart Property Matching strip, and 6-item pagination. |
| **Property Details** | `property-details.html` | Interactive multi-image gallery, price & status badges, area/beds/baths/furnishing specs, amenity chips, client reviews & review submission, inline Contact Agent form, Schedule Site Visit modal, Demo Booking modal, Illustrative Valuation card, and Similar Properties. |
| **About Us** | `about.html` | Company heritage, mission & vision cards, statistics strip, and RERA-registered Agents Directory. |
| **Contact Us** | `contact.html` | Corporate HQ & regional desks directory, validated contact form that logs notifications to Admin. |
| **Authentication** | `login.html`, `register.html` | Split-screen login with Remember Me, Forgot Password demo modal, 1-click Demo Role buttons (Customer, Agent, Admin), and validated registration for Customers or Agents. |

---

## 2. Role-Based Features

### Customer Role (`user-dashboard.html` & standalone pages)
- **Overview:** Live counts for Saved Favourites, Enquiries, Site Visits, Bookings, plus Smart Picks in the user's preferred city and a Recent Activities feed.
- **My Profile:** Update full name, phone, preferred city, and optional password.
- **Favourite Properties (`favourites.html`):** View and toggle saved properties.
- **My Enquiries (`enquiries.html`):** Track submitted enquiries and advisor replies.
- **My Site Visits (`site-visits.html`):** View scheduled visits and cancel pending requests.
- **My Bookings (`bookings.html`):** Track token reservations and linked demo payment statuses.
- **Notifications:** View alerts and mark all as read.

### Agent Role (`agent-dashboard.html`)
- **Agent Overview:** Live listing, enquiry, site visit, and booking stats with a CSS Portfolio Breakdown bar chart.
- **Agent Profile:** Update advisor name, RERA license number, specialization, phone, and bio.
- **Add New Property:** Create listings with Buy/Rent purpose, category, type, location, price, dimensions, furnishing, image asset, status, description, and amenities.
- **Manage Properties:** Searchable, status-filterable table with Bootstrap Edit modal and Delete confirmation modal.
- **Customer Enquiries:** View client questions and send replies (automatically notifying the customer).
- **Manage Site Visits & Bookings:** Update visit statuses (`Pending`, `Approved`, `Completed`, `Cancelled`) and booking statuses (`Pending`, `Confirmed`, `Cancelled`).

### Admin Role (`admin-dashboard.html`)
- **Admin Overview:** Live `LocalStorage` metrics (Total Users, Total Agents, Total Properties, Available Properties, Sold Properties, Total Enquiries, Total Bookings, Total Revenue Demo), Quick Action buttons, CSS bar charts (`Properties by City`, `Inventory by Status`), Latest Properties, and Recent Enquiries.
- **Directory Management:** Activate/deactivate or delete users; view RERA agent directory.
- **Catalog CRUD:** Full Add/Edit/Delete for Properties, Property Categories/Types, Locations, and Amenities.
- **Operations Management:** Manage Enquiries, Site Visits, Bookings, Demo Payments (`Paid`, `Pending`, `Failed`), and Reviews.
- **Reports & Analytics:** Portfolio valuation, paid demo booking revenue, and Listings by Property Type CSS chart.
- **Website Settings:** Update site name, tagline, contact details, headquarters, and reset demo database back to seed data.

---

## 3. Simulated Frontend Intelligence (`js/ai-features.js`)

> **Note:** All AI-inspired features are deterministic frontend heuristics running in Vanilla JavaScript without external AI or ML APIs.

1. **Smart Property Recommendations:** Scores available properties out of 99% based on preferred city/location, property type, budget proximity, and bedroom count.
2. **Property Price Estimator:** Computes an illustrative market value, ±7% range, ₹/sq.ft rate, and formula summary using location base rates, property type multipliers, area, bedrooms, and furnishing status.
3. **Smart Property Matching:** Dynamically surfaces top-matching listings in real time as users adjust search filters.
