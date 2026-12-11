# ESTATELY – Logical Data Model (15 JavaScript Collections)

> **Important:** These 15 structures are **JavaScript arrays and objects persisted in browser `LocalStorage`** (prefixed with `estately_db_v1_`), **not** SQL database tables. Relational integrity is simulated in `js/storage.js` using numeric IDs.

---

## 1. Summary of 15 Logical Collections

| # | Collection | Primary Key | Foreign Keys | Description |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `Roles` | `id` | — | User roles (`Admin`, `Agent`, `Customer`) |
| 2 | `Users` | `id` | `roleId` → `Roles.id` | Registered platform accounts (16 seeded) |
| 3 | `Agents` | `id` | `userId` → `Users.id` | RERA-licensed advisor profiles (5 seeded) |
| 4 | `Properties` | `id` | `propertyTypeId`, `locationId`, `agentId` | Property listings (20 seeded across 5 cities) |
| 5 | `PropertyTypes` | `id` | — | Types (`Apartment`, `Villa`, `Penthouse`, `Commercial`, `Plot`, `Independent House`) |
| 6 | `PropertyImages` | `id` | `propertyId` → `Properties.id` | Primary and gallery image paths per property |
| 7 | `Locations` | `id` | — | 10 Indian locations with `avgPricePerSqFt` |
| 8 | `Amenities` | `id` | — | 10 luxury amenities with Bootstrap Icon classes |
| 9 | `PropertyAmenities` | `id` | `propertyId`, `amenityId` | Many-to-many join between Properties and Amenities |
| 10 | `Favorites` | `id` | `userId`, `propertyId` | Customer saved properties |
| 11 | `Enquiries` | `id` | `userId`, `propertyId` | Client enquiries and advisor replies |
| 12 | `SiteVisits` | `id` | `userId`, `propertyId` | Scheduled property walkthroughs |
| 13 | `Bookings` | `id` | `userId`, `propertyId` | Token reservations |
| 14 | `Payments` | `id` | `bookingId` → `Bookings.id` | 1:1 simulated payment records per booking |
| 15 | `Reviews` | `id` | `userId`, `propertyId` | Star ratings and client feedback |

*(Supporting collections: `Notifications` linked by `userId`, and `WebsiteSettings` configuration object.)*

---

## 2. Entity Relationships

- `Roles` (1) ──▶ (M) `Users`
- `Users` (1) ──▶ (0..1) `Agents`
- `Agents` (1) ──▶ (M) `Properties`
- `PropertyTypes` (1) ──▶ (M) `Properties`
- `Locations` (1) ──▶ (M) `Properties`
- `Properties` (1) ──▶ (M) `PropertyImages`
- `Properties` (1) ──▶ (M) `PropertyAmenities` ◀── (M) `Amenities` (1)
- `Users` (1) ──▶ (M) `Favorites` ◀── (M) `Properties` (1)
- `Users` (1) ──▶ (M) `Enquiries` ◀── (M) `Properties` (1)
- `Users` (1) ──▶ (M) `SiteVisits` ◀── (M) `Properties` (1)
- `Users` (1) ──▶ (M) `Bookings` ◀── (M) `Properties` (1)
- `Bookings` (1) ──▶ (1) `Payments`
- `Users` (1) ──▶ (M) `Reviews` ◀── (M) `Properties` (1)
