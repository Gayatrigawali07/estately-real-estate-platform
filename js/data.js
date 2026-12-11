/**
 * js/data.js
 * ESTATELY – Premium Real Estate
 * Seed Data for 15 Logical Relational Tables + Notifications & WebsiteSettings
 */

window.SEED_DATA = {
  Roles: [
    { id: 1, name: 'Admin', description: 'Platform administrator with full system control' },
    { id: 2, name: 'Agent', description: 'Licensed real estate advisor managing listings and clients' },
    { id: 3, name: 'Customer', description: 'Property buyer, investor, or tenant' }
  ],

  Users: [
    { id: 1, roleId: 1, fullName: 'Vikramaditya Mehta', email: 'admin@estately.in', phone: '+91 98200 10001', password: 'Admin@123', city: 'Mumbai', status: 'Active', createdAt: '2026-01-05' },
    { id: 2, roleId: 2, fullName: 'Aarav Deshmukh', email: 'agent@estately.in', phone: '+91 98220 20001', password: 'Agent@123', city: 'Pune', status: 'Active', createdAt: '2026-01-10' },
    { id: 3, roleId: 2, fullName: 'Nandini Kulkarni', email: 'nandini.k@estately.in', phone: '+91 98201 20002', password: 'Agent@123', city: 'Mumbai', status: 'Active', createdAt: '2026-01-12' },
    { id: 4, roleId: 2, fullName: 'Rohan Iyer', email: 'rohan.iyer@estately.in', phone: '+91 98450 20003', password: 'Agent@123', city: 'Bangalore', status: 'Active', createdAt: '2026-01-15' },
    { id: 5, roleId: 2, fullName: 'Meera Reddy', email: 'meera.reddy@estately.in', phone: '+91 98490 20004', password: 'Agent@123', city: 'Hyderabad', status: 'Active', createdAt: '2026-01-18' },
    { id: 6, roleId: 2, fullName: 'Siddharth Joshi', email: 'siddharth.j@estately.in', phone: '+91 98230 20005', password: 'Agent@123', city: 'Nashik', status: 'Active', createdAt: '2026-01-20' },
    { id: 7, roleId: 3, fullName: 'Ananya Sharma', email: 'customer@estately.in', phone: '+91 98111 30001', password: 'Customer@123', city: 'Pune', status: 'Active', createdAt: '2026-02-01' },
    { id: 8, roleId: 3, fullName: 'Kabir Malhotra', email: 'kabir.m@example.in', phone: '+91 98111 30002', password: 'Customer@123', city: 'Mumbai', status: 'Active', createdAt: '2026-02-04' },
    { id: 9, roleId: 3, fullName: 'Priya Nair', email: 'priya.nair@example.in', phone: '+91 98111 30003', password: 'Customer@123', city: 'Bangalore', status: 'Active', createdAt: '2026-02-06' },
    { id: 10, roleId: 3, fullName: 'Devansh Patel', email: 'devansh.p@example.in', phone: '+91 98111 30004', password: 'Customer@123', city: 'Pune', status: 'Active', createdAt: '2026-02-08' },
    { id: 11, roleId: 3, fullName: 'Ishita Verma', email: 'ishita.v@example.in', phone: '+91 98111 30005', password: 'Customer@123', city: 'Hyderabad', status: 'Active', createdAt: '2026-02-10' },
    { id: 12, roleId: 3, fullName: 'Arjun Kapoor', email: 'arjun.k@example.in', phone: '+91 98111 30006', password: 'Customer@123', city: 'Mumbai', status: 'Active', createdAt: '2026-12-12' },
    { id: 13, roleId: 3, fullName: 'Sneha Gokhale', email: 'sneha.g@example.in', phone: '+91 98111 30007', password: 'Customer@123', city: 'Nashik', status: 'Active', createdAt: '2026-02-14' },
    { id: 14, roleId: 3, fullName: 'Aditya Rao', email: 'aditya.rao@example.in', phone: '+91 98111 30008', password: 'Customer@123', city: 'Bangalore', status: 'Active', createdAt: '2026-02-16' },
    { id: 15, roleId: 3, fullName: 'Kavya Menon', email: 'kavya.m@example.in', phone: '+91 98111 30009', password: 'Customer@123', city: 'Hyderabad', status: 'Active', createdAt: '2026-02-18' },
    { id: 16, roleId: 3, fullName: 'Nikhil Bhosale', email: 'nikhil.b@example.in', phone: '+91 98111 30010', password: 'Customer@123', city: 'Pune', status: 'Active', createdAt: '2026-02-20' }
  ],

  Agents: [
    { id: 1, userId: 2, licenseNo: 'MAHARERA-A521000182', specialization: 'Luxury Villas & Penthouses', experienceYears: 9, rating: 4.9, bio: 'Senior property advisor specializing in Koregaon Park and Baner luxury residences.' },
    { id: 2, userId: 3, licenseNo: 'MAHARERA-A519000419', specialization: 'Sea-View Residences', experienceYears: 11, rating: 4.8, bio: 'Premier coastal Mumbai specialist covering Worli, Bandra West, and Powai.' },
    { id: 3, userId: 4, licenseNo: 'KARERA-PRM-008341', specialization: 'Commercial & Tech Parks', experienceYears: 8, rating: 4.7, bio: 'Commercial & luxury residential strategist in Indiranagar and Whitefield.' },
    { id: 4, userId: 5, licenseNo: 'TSRERA-A022000512', specialization: 'Gated Communities & Estates', experienceYears: 7, rating: 4.9, bio: 'Advisor for ultra-luxury villas and sky-residences in Jubilee & Banjara Hills.' },
    { id: 5, userId: 6, licenseNo: 'MAHARERA-A516000904', specialization: 'Vineyard Estates & Plots', experienceYears: 10, rating: 4.8, bio: 'Specializing in serene boutique villas and investment estates in Nashik.' }
  ],

  PropertyTypes: [
    { id: 1, name: 'Apartment', description: 'High-rise luxury apartments & sky residences' },
    { id: 2, name: 'Villa', description: 'Independent designer villas with private gardens' },
    { id: 3, name: 'Penthouse', description: 'Top-floor duplexes with panoramic terraces' },
    { id: 4, name: 'Commercial', description: 'Grade-A corporate offices & retail spaces' },
    { id: 5, name: 'Plot', description: 'NA luxury residential & estate land parcels' },
    { id: 6, name: 'Independent House', description: 'Private designer bungalows and townhomes' }
  ],

  Locations: [
    { id: 1, area: 'Koregaon Park', city: 'Pune', state: 'Maharashtra', pincode: '411001', avgPricePerSqFt: 16500 },
    { id: 2, area: 'Baner', city: 'Pune', state: 'Maharashtra', pincode: '411045', avgPricePerSqFt: 11200 },
    { id: 3, area: 'Bandra West', city: 'Mumbai', state: 'Maharashtra', pincode: '400050', avgPricePerSqFt: 48000 },
    { id: 4, area: 'Worli Sea Face', city: 'Mumbai', state: 'Maharashtra', pincode: '400018', avgPricePerSqFt: 56000 },
    { id: 5, area: 'Powai', city: 'Mumbai', state: 'Maharashtra', pincode: '400076', avgPricePerSqFt: 26500 },
    { id: 6, area: 'Gangapur Road', city: 'Nashik', state: 'Maharashtra', pincode: '422013', avgPricePerSqFt: 7400 },
    { id: 7, area: 'Indiranagar', city: 'Bangalore', state: 'Karnataka', pincode: '560038', avgPricePerSqFt: 18500 },
    { id: 8, area: 'Whitefield', city: 'Bangalore', state: 'Karnataka', pincode: '560066', avgPricePerSqFt: 11800 },
    { id: 9, area: 'Jubilee Hills', city: 'Hyderabad', state: 'Telangana', pincode: '500033', avgPricePerSqFt: 15800 },
    { id: 10, area: 'Banjara Hills', city: 'Hyderabad', state: 'Telangana', pincode: '500034', avgPricePerSqFt: 14600 }
  ],

  Amenities: [
    { id: 1, name: 'Infinity Swimming Pool', icon: 'bi-water' },
    { id: 2, name: '24/7 Biometric Security', icon: 'bi-shield-check' },
    { id: 3, name: 'Covered Valet Parking', icon: 'bi-car-front' },
    { id: 4, name: 'Private Clubhouse & Gym', icon: 'bi-heart-pulse' },
    { id: 5, name: '100% DG Power Backup', icon: 'bi-lightning-charge' },
    { id: 6, name: 'Landscaped Zen Garden', icon: 'bi-tree' },
    { id: 7, name: 'Smart Home Automation', icon: 'bi-cpu' },
    { id: 8, name: 'Private Sky Terrace', icon: 'bi-sun' },
    { id: 9, name: 'High-Speed Private Lift', icon: 'bi-building-up' },
    { id: 10, name: 'EV Charging Station', icon: 'bi-ev-station' }
  ],

  Properties: [
    {
      id: 1, title: 'The Estately Sky Villa',
      description: 'An architectural masterpiece overlooking Koregaon Park canopy with Italian marble flooring, double-height living room, and smart climate automation.',
      propertyTypeId: 3, category: 'Luxury Residential', listingPurpose: 'Buy', featured: true, price: 68500000, locationId: 1,
      bedrooms: 4, bathrooms: 5, areaSqFt: 4100, furnishingStatus: 'Furnished',
      agentId: 1, status: 'Available', listingDate: '2026-11-28'
    },
    {
      id: 2, title: 'Worli Crest Sea-View Residence',
      description: 'Uninterrupted Arabian Sea vistas from the 38th floor. Features private elevator lobby, chef-grade modular kitchen, and concierge services.',
      propertyTypeId: 1, category: 'Luxury Residential', listingPurpose: 'Buy', featured: true, price: 145000000, locationId: 4,
      bedrooms: 4, bathrooms: 4, areaSqFt: 2850, furnishingStatus: 'Semi-Furnished',
      agentId: 2, status: 'Available', listingDate: '2026-11-25'
    },
    {
      id: 3, title: 'Bandra Pali Hill Heritage Villa',
      description: 'Contemporary tropical villa nestled in a quiet Bandra lane with a heated plunge pool, teakwood deck, and private courtyard.',
      propertyTypeId: 2, category: 'Luxury Residential', listingPurpose: 'Buy', featured: true, price: 210000000, locationId: 3,
      bedrooms: 5, bathrooms: 6, areaSqFt: 4800, furnishingStatus: 'Furnished',
      agentId: 2, status: 'Booked', listingDate: '2026-11-18'
    },
    {
      id: 4, title: 'Baner Emerald Courtyard',
      description: 'Spacious 3 BHK corner residence in a low-density gated enclave near Balewadi High Street with cross-ventilation and sunlit balconies.',
      propertyTypeId: 1, category: 'Residential', listingPurpose: 'Buy', featured: true, price: 24500000, locationId: 2,
      bedrooms: 3, bathrooms: 3, areaSqFt: 2150, furnishingStatus: 'Semi-Furnished',
      agentId: 1, status: 'Available', listingDate: '2026-12-01'
    },
    {
      id: 5, title: 'Indiranagar Sovereign Corporate Suite',
      description: 'Grade-A boutique commercial floorplate on 100 Feet Road with acoustic glass partitions, executive boardroom, and 8 reserved bays.',
      propertyTypeId: 4, category: 'Commercial', listingPurpose: 'Buy', featured: true, price: 82000000, locationId: 7,
      bedrooms: 0, bathrooms: 4, areaSqFt: 4500, furnishingStatus: 'Furnished',
      agentId: 3, status: 'Available', listingDate: '2026-11-22'
    },
    {
      id: 6, title: 'Jubilee Hills Lotus Mansion',
      description: 'Expansive contemporary bungalow set on a 700 sq. yd. plot featuring home theatre, infinity pool, and landscaped lawn.',
      propertyTypeId: 6, category: 'Luxury Residential', listingPurpose: 'Buy', featured: true, price: 118000000, locationId: 9,
      bedrooms: 5, bathrooms: 6, areaSqFt: 6200, furnishingStatus: 'Furnished',
      agentId: 4, status: 'Available', listingDate: '2026-11-30'
    },
    {
      id: 7, title: 'Powai Lakeview Executive Lease',
      description: 'Refined 3 BHK residence available for luxury corporate lease offering panoramic views of Powai Lake and full clubhouse privileges.',
      propertyTypeId: 1, category: 'Rental', listingPurpose: 'Rent', featured: false, price: 240000, locationId: 5,
      bedrooms: 3, bathrooms: 3, areaSqFt: 1980, furnishingStatus: 'Furnished',
      agentId: 2, status: 'Available', listingDate: '2026-11-15'
    },
    {
      id: 8, title: 'Gangapur Vineyard Retreat Villa',
      description: 'Serene weekend-ready luxury villa in Nashik wine country with wrap-around verandah, organic garden, and solar power.',
      propertyTypeId: 2, category: 'Luxury Residential', listingPurpose: 'Buy', featured: false, price: 32000000, locationId: 6,
      bedrooms: 4, bathrooms: 4, areaSqFt: 3800, furnishingStatus: 'Furnished',
      agentId: 5, status: 'Available', listingDate: '2026-12-02'
    },
    {
      id: 9, title: 'Whitefield Tech Boulevard Tower',
      description: 'Modern LEED-certified commercial office unit in Bangalore IT corridor, ideal for global capability centers and fintech teams.',
      propertyTypeId: 4, category: 'Commercial', listingPurpose: 'Buy', featured: false, price: 64000000, locationId: 8,
      bedrooms: 0, bathrooms: 3, areaSqFt: 5200, furnishingStatus: 'Unfurnished',
      agentId: 3, status: 'Available', listingDate: '2026-11-12'
    },
    {
      id: 10, title: 'Banjara Hills Royal Penthouse',
      description: 'Triplex sky penthouse featuring private rooftop lap pool, travertine stone walls, and panoramic Hyderabad city views.',
      propertyTypeId: 3, category: 'Luxury Residential', listingPurpose: 'Buy', featured: false, price: 95000000, locationId: 10,
      bedrooms: 4, bathrooms: 5, areaSqFt: 5400, furnishingStatus: 'Furnished',
      agentId: 4, status: 'Sold', listingDate: '2026-10-28'
    },
    {
      id: 11, title: 'Koregaon Park Ivory Residence',
      description: 'Boutique 2 BHK luxury apartment on Lane 7 available for long-term lease with bespoke oak cabinetry and 24/7 concierge.',
      propertyTypeId: 1, category: 'Rental', listingPurpose: 'Rent', featured: false, price: 135000, locationId: 1,
      bedrooms: 2, bathrooms: 2, areaSqFt: 1650, furnishingStatus: 'Furnished',
      agentId: 1, status: 'Available', listingDate: '2026-12-04'
    },
    {
      id: 12, title: 'Whitefield Willow Grove Villa',
      description: 'Gated community 4 BHK independent house with double-car garage, private backyard deck, and proximity to international schools.',
      propertyTypeId: 6, category: 'Residential', listingPurpose: 'Buy', featured: false, price: 46500000, locationId: 8,
      bedrooms: 4, bathrooms: 4, areaSqFt: 3600, furnishingStatus: 'Semi-Furnished',
      agentId: 3, status: 'Available', listingDate: '2026-11-19'
    },
    {
      id: 13, title: 'Baner Apex Commercial Plaza',
      description: 'High-visibility showroom & office space on Baner Main Road available for commercial lease with glass frontage and visitor parking.',
      propertyTypeId: 4, category: 'Rental', listingPurpose: 'Rent', featured: false, price: 320000, locationId: 2,
      bedrooms: 0, bathrooms: 2, areaSqFt: 3100, furnishingStatus: 'Semi-Furnished',
      agentId: 1, status: 'Available', listingDate: '2026-11-08'
    },
    {
      id: 14, title: 'Gangapur Estate Crest Plot',
      description: 'Clear-title NA corner bungalow plot in an exclusive gated layout with underground utilities and paved avenues.',
      propertyTypeId: 5, category: 'Land & Plots', listingPurpose: 'Buy', featured: false, price: 18500000, locationId: 6,
      bedrooms: 0, bathrooms: 0, areaSqFt: 4200, furnishingStatus: 'Unfurnished',
      agentId: 5, status: 'Available', listingDate: '2026-11-10'
    },
    {
      id: 15, title: 'Indiranagar Pavilion Apartment',
      description: 'Sun-drenched 3 BHK apartment walking distance from metro station, curated cafes, and boutique wellness clubs.',
      propertyTypeId: 1, category: 'Residential', listingPurpose: 'Buy', featured: false, price: 41000000, locationId: 7,
      bedrooms: 3, bathrooms: 3, areaSqFt: 2200, furnishingStatus: 'Semi-Furnished',
      agentId: 3, status: 'Booked', listingDate: '2026-11-05'
    },
    {
      id: 16, title: 'Bandra Carter Road Sky Duplex',
      description: 'Ultra-exclusive sea-facing duplex penthouse available for executive lease with wrap-around champagne deck and private lift.',
      propertyTypeId: 3, category: 'Rental', listingPurpose: 'Rent', featured: false, price: 650000, locationId: 3,
      bedrooms: 4, bathrooms: 5, areaSqFt: 3900, furnishingStatus: 'Furnished',
      agentId: 2, status: 'Available', listingDate: '2026-12-03'
    },
    {
      id: 17, title: 'Jubilee Hills Meridian Enclave',
      description: 'Refined 3 BHK residence in a boutique 12-unit tower offering privacy, teak flooring, and zero shared walls.',
      propertyTypeId: 1, category: 'Residential', listingPurpose: 'Buy', featured: false, price: 36500000, locationId: 9,
      bedrooms: 3, bathrooms: 3, areaSqFt: 2450, furnishingStatus: 'Unfurnished',
      agentId: 4, status: 'Available', listingDate: '2026-11-26'
    },
    {
      id: 18, title: 'Powai Hiranandani Executive Suite',
      description: 'Turnkey furnished corporate office space overlooking the central plaza with 45 workstations and server room.',
      propertyTypeId: 4, category: 'Commercial', listingPurpose: 'Buy', featured: false, price: 59000000, locationId: 5,
      bedrooms: 0, bathrooms: 2, areaSqFt: 2300, furnishingStatus: 'Furnished',
      agentId: 2, status: 'Available', listingDate: '2026-11-14'
    },
    {
      id: 19, title: 'Koregaon Park Heritage Plot',
      description: 'Rare prime residential land parcel in North Main Road zone, suited for a bespoke private family residence.',
      propertyTypeId: 5, category: 'Land & Plots', listingPurpose: 'Buy', featured: false, price: 74000000, locationId: 1,
      bedrooms: 0, bathrooms: 0, areaSqFt: 5000, furnishingStatus: 'Unfurnished',
      agentId: 1, status: 'Sold', listingDate: '2026-10-15'
    },
    {
      id: 20, title: 'Banjara Hills Serenity Residence',
      description: 'Well-appointed 2 BHK luxury apartment with garden balcony, modular kitchen, and EV-ready parking bay.',
      propertyTypeId: 1, category: 'Residential', listingPurpose: 'Buy', featured: false, price: 21500000, locationId: 10,
      bedrooms: 2, bathrooms: 2, areaSqFt: 1520, furnishingStatus: 'Semi-Furnished',
      agentId: 4, status: 'Available', listingDate: '2026-12-05'
    }
  ],

  PropertyImages: [
    { id: 1, propertyId: 1, imageUrl: 'images/property-penthouse.jpg', isPrimary: true },
    { id: 2, propertyId: 1, imageUrl: 'images/property-kitchen.jpg', isPrimary: false },
    { id: 3, propertyId: 1, imageUrl: 'images/property-bedroom.jpg', isPrimary: false },
    { id: 4, propertyId: 2, imageUrl: 'images/property-apartment.jpg', isPrimary: true },
    { id: 5, propertyId: 2, imageUrl: 'images/property-penthouse.jpg', isPrimary: false },
    { id: 6, propertyId: 2, imageUrl: 'images/property-bedroom.jpg', isPrimary: false },
    { id: 7, propertyId: 3, imageUrl: 'images/property-villa.jpg', isPrimary: true },
    { id: 8, propertyId: 3, imageUrl: 'images/property-kitchen.jpg', isPrimary: false },
    { id: 9, propertyId: 4, imageUrl: 'images/property-apartment.jpg', isPrimary: true },
    { id: 10, propertyId: 4, imageUrl: 'images/property-bedroom.jpg', isPrimary: false },
    { id: 11, propertyId: 5, imageUrl: 'images/property-commercial.jpg', isPrimary: true },
    { id: 12, propertyId: 6, imageUrl: 'images/property-house.jpg', isPrimary: true },
    { id: 13, propertyId: 6, imageUrl: 'images/property-kitchen.jpg', isPrimary: false },
    { id: 14, propertyId: 7, imageUrl: 'images/property-apartment.jpg', isPrimary: true },
    { id: 15, propertyId: 8, imageUrl: 'images/property-villa.jpg', isPrimary: true },
    { id: 16, propertyId: 9, imageUrl: 'images/property-commercial.jpg', isPrimary: true },
    { id: 17, propertyId: 10, imageUrl: 'images/property-penthouse.jpg', isPrimary: true },
    { id: 18, propertyId: 11, imageUrl: 'images/property-bedroom.jpg', isPrimary: true },
    { id: 19, propertyId: 12, imageUrl: 'images/property-house.jpg', isPrimary: true },
    { id: 20, propertyId: 13, imageUrl: 'images/property-commercial.jpg', isPrimary: true },
    { id: 21, propertyId: 14, imageUrl: 'images/property-plot.svg', isPrimary: true },
    { id: 22, propertyId: 15, imageUrl: 'images/property-apartment.jpg', isPrimary: true },
    { id: 23, propertyId: 16, imageUrl: 'images/property-penthouse.jpg', isPrimary: true },
    { id: 24, propertyId: 17, imageUrl: 'images/property-kitchen.jpg', isPrimary: true },
    { id: 25, propertyId: 18, imageUrl: 'images/property-commercial.jpg', isPrimary: true },
    { id: 26, propertyId: 19, imageUrl: 'images/property-plot.svg', isPrimary: true },
    { id: 27, propertyId: 20, imageUrl: 'images/property-apartment.jpg', isPrimary: true }
  ],

  PropertyAmenities: [
    { id: 1, propertyId: 1, amenityId: 1 }, { id: 2, propertyId: 1, amenityId: 2 }, { id: 3, propertyId: 1, amenityId: 7 }, { id: 4, propertyId: 1, amenityId: 8 },
    { id: 5, propertyId: 2, amenityId: 2 }, { id: 6, propertyId: 2, amenityId: 3 }, { id: 7, propertyId: 2, amenityId: 4 }, { id: 8, propertyId: 2, amenityId: 9 },
    { id: 9, propertyId: 3, amenityId: 1 }, { id: 10, propertyId: 3, amenityId: 6 }, { id: 11, propertyId: 3, amenityId: 7 },
    { id: 12, propertyId: 4, amenityId: 2 }, { id: 13, propertyId: 4, amenityId: 3 }, { id: 14, propertyId: 4, amenityId: 4 }, { id: 15, propertyId: 4, amenityId: 10 },
    { id: 16, propertyId: 5, amenityId: 2 }, { id: 17, propertyId: 5, amenityId: 3 }, { id: 18, propertyId: 5, amenityId: 5 }, { id: 19, propertyId: 5, amenityId: 9 },
    { id: 20, propertyId: 6, amenityId: 1 }, { id: 21, propertyId: 6, amenityId: 6 }, { id: 22, propertyId: 6, amenityId: 7 }, { id: 23, propertyId: 6, amenityId: 10 },
    { id: 24, propertyId: 7, amenityId: 1 }, { id: 25, propertyId: 7, amenityId: 4 }, { id: 26, propertyId: 7, amenityId: 5 },
    { id: 27, propertyId: 8, amenityId: 6 }, { id: 28, propertyId: 8, amenityId: 8 }, { id: 29, propertyId: 8, amenityId: 10 },
    { id: 30, propertyId: 9, amenityId: 2 }, { id: 31, propertyId: 9, amenityId: 5 }, { id: 32, propertyId: 9, amenityId: 10 },
    { id: 33, propertyId: 10, amenityId: 1 }, { id: 34, propertyId: 10, amenityId: 7 }, { id: 35, propertyId: 10, amenityId: 8 },
    { id: 36, propertyId: 11, amenityId: 2 }, { id: 37, propertyId: 11, amenityId: 3 }, { id: 38, propertyId: 11, amenityId: 7 },
    { id: 39, propertyId: 12, amenityId: 1 }, { id: 40, propertyId: 12, amenityId: 4 }, { id: 41, propertyId: 12, amenityId: 6 },
    { id: 42, propertyId: 16, amenityId: 1 }, { id: 43, propertyId: 16, amenityId: 8 }, { id: 44, propertyId: 16, amenityId: 9 },
    { id: 45, propertyId: 20, amenityId: 2 }, { id: 46, propertyId: 20, amenityId: 3 }, { id: 47, propertyId: 20, amenityId: 10 }
  ],

  Favorites: [
    { id: 1, userId: 7, propertyId: 1, createdAt: '2026-12-01' },
    { id: 2, userId: 7, propertyId: 4, createdAt: '2026-12-03' },
    { id: 3, userId: 8, propertyId: 2, createdAt: '2026-12-02' }
  ],

  Enquiries: [
    { id: 1, userId: 7, propertyId: 1, subject: 'Floor plan & RERA certificate', message: 'Could you please share the detailed floor plan and possession timeline for The Estately Sky Villa?', status: 'Replied', reply: 'Shared the RERA dossier and 4th-quarter handover schedule via email.', createdAt: '2026-12-02' },
    { id: 2, userId: 7, propertyId: 4, subject: 'Parking allocation query', message: 'Does this 3 BHK unit include two covered EV-ready parking bays?', status: 'Pending', reply: '', createdAt: '2026-12-06' },
    { id: 3, userId: 8, propertyId: 2, subject: 'Private viewing request', message: 'Interested in an evening walkthrough of the 38th floor residence.', status: 'Replied', reply: 'Confirmed availability this Saturday at 5:30 PM.', createdAt: '2026-12-04' }
  ],

  SiteVisits: [
    { id: 1, userId: 7, propertyId: 1, visitDate: '2026-12-15', visitTime: '11:00 AM', notes: 'Visiting with family to inspect terrace orientation.', status: 'Approved', createdAt: '2026-12-05' },
    { id: 2, userId: 7, propertyId: 11, visitDate: '2026-12-18', visitTime: '04:30 PM', notes: 'Interested in immediate possession.', status: 'Pending', createdAt: '2026-12-07' },
    { id: 3, userId: 8, propertyId: 2, visitDate: '2026-12-14', visitTime: '05:30 PM', notes: 'Sunset sea-view inspection.', status: 'Completed', createdAt: '2026-12-01' }
  ],

  Bookings: [
    { id: 1, userId: 7, propertyId: 4, bookingDate: '2026-12-05', tokenAmount: 500000, status: 'Confirmed', notes: 'Token reservation for Tower B, Unit 1204.' },
    { id: 2, userId: 8, propertyId: 3, bookingDate: '2026-11-29', tokenAmount: 2500000, status: 'Confirmed', notes: 'Escrow reservation under legal review.' },
    { id: 3, userId: 9, propertyId: 15, bookingDate: '2026-12-01', tokenAmount: 1000000, status: 'Pending', notes: 'Awaiting bank pre-approval letter.' }
  ],

  Payments: [
    { id: 1, bookingId: 1, amount: 500000, paymentMethod: 'RTGS / NEFT (Demo)', paymentStatus: 'Paid', transactionRef: 'EST-TXN-88412', paymentDate: '2026-12-05' },
    { id: 2, bookingId: 2, amount: 2500000, paymentMethod: 'Escrow Wire (Demo)', paymentStatus: 'Paid', transactionRef: 'EST-TXN-88109', paymentDate: '2026-11-29' },
    { id: 3, bookingId: 3, amount: 1000000, paymentMethod: 'Cheque / DD (Demo)', paymentStatus: 'Pending', transactionRef: 'EST-TXN-88350', paymentDate: '2026-12-01' }
  ],

  Reviews: [
    { id: 1, userId: 7, propertyId: 1, rating: 5, comment: 'Impeccable natural light, tranquil surroundings in Koregaon Park, and responsive advisory.', createdAt: '2026-12-03' },
    { id: 2, userId: 8, propertyId: 2, rating: 5, comment: 'The sea view from the main living deck is unmatched in Worli.', createdAt: '2026-12-05' },
    { id: 3, userId: 9, propertyId: 5, rating: 4, comment: 'Excellent Indiranagar location and acoustic finish for our executive team.', createdAt: '2026-12-02' }
  ],

  Notifications: [
    { id: 1, userId: 7, title: 'Site Visit Approved', message: 'Your visit to The Estately Sky Villa on 2026-12-15 at 11:00 AM is confirmed.', isRead: false, createdAt: '2026-12-06' },
    { id: 2, userId: 7, title: 'Enquiry Replied', message: 'Aarav Deshmukh replied to your enquiry on The Estately Sky Villa.', isRead: false, createdAt: '2026-12-03' },
    { id: 3, userId: 2, title: 'New Enquiry Received', message: 'Ananya Sharma asked about parking allocation for Baner Emerald Courtyard.', isRead: false, createdAt: '2026-12-06' }
  ],

  WebsiteSettings: {
    siteName: 'ESTATELY',
    tagline: 'Find Your Place. Define Your Lifestyle.',
    contactEmail: 'concierge@estately.in',
    contactPhone: '+91 22 4890 7700',
    headquarters: 'One BKC, Bandra Kurla Complex, Mumbai 400051',
    currencySymbol: '₹',
    enableAiFeatures: true
  }
};
