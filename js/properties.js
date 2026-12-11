/**
 * js/properties.js
 * ESTATELY – Property Card Renderer (Grid & List Views) & CRUD Helpers
 */

window.PropertyModule = {
  renderCard(prop, extraBadgeHtml = '', viewMode = 'grid') {
    const isFav = window.FavouritesModule.isFavourite(prop.id);
    const statusClass = (prop.status || 'Available').toLowerCase();
    const esc = window.DB.escapeHtml;
    const isList = viewMode === 'list';

    return `
      <div class="${isList ? 'col-12' : 'col-md-6 col-lg-4'}">
        <div class="property-card ${isList ? 'property-card-list' : ''}">
          <div class="property-img-wrap">
            <a href="property-details.html?id=${prop.id}">
              <img src="${esc(prop.primaryImage)}" alt="${esc(prop.title)}" loading="lazy" onerror="this.src='images/property-apartment.jpg'">
            </a>
            <div class="property-badge-top">
              <span class="badge-purpose">${esc(prop.listingPurpose || 'Buy')}</span>
              <span class="badge-status ${statusClass}">${esc(prop.status)}</span>
              <span class="badge-type">${esc(prop.typeName)}</span>
            </div>
            <button type="button" class="btn-fav-icon ${isFav ? 'active' : ''}" data-fav-id="${prop.id}" title="Toggle Favourite" aria-label="Toggle Favourite">
              <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
            </button>
          </div>
          <div class="p-3 p-xl-4 d-flex flex-column flex-grow-1">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
              <span class="property-price">${window.DB.formatINR(prop.price, prop.listingPurpose)}</span>
              ${extraBadgeHtml || (prop.featured ? '<span class="badge bg-gold-soft text-dark border"><i class="bi bi-patch-check-fill text-gold me-1"></i>Featured</span>' : '')}
            </div>
            <h5 class="fw-bold mb-1 fs-6">
              <a href="property-details.html?id=${prop.id}" class="text-navy">${esc(prop.title)}</a>
            </h5>
            <p class="text-muted small mb-2">
              <i class="bi bi-geo-alt text-gold me-1"></i>${esc(prop.locationName)}, ${esc(prop.city)}
            </p>
            <p class="small text-secondary mb-3" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
              ${esc(prop.description)}
            </p>
            <div class="property-meta">
              ${prop.bedrooms > 0 ? `<span><i class="bi bi-door-open"></i> ${prop.bedrooms} Beds</span>` : `<span><i class="bi bi-building"></i> ${esc(prop.category)}</span>`}
              ${prop.bathrooms > 0 ? `<span><i class="bi bi-droplet"></i> ${prop.bathrooms} Baths</span>` : ''}
              <span><i class="bi bi-aspect-ratio"></i> ${Number(prop.areaSqFt).toLocaleString('en-IN')} sq.ft</span>
            </div>
            <div class="d-grid mt-3">
              <a href="property-details.html?id=${prop.id}" class="btn btn-outline-royal btn-sm">View Details <i class="bi bi-arrow-right ms-1"></i></a>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  bindFavouriteButtons(containerEl = document) {
    containerEl.querySelectorAll('[data-fav-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.FavouritesModule.toggle(btn.dataset.favId, btn);
      });
    });
  },

  createProperty(data) {
    const newProp = window.DB.insertRecord('Properties', {
      title: data.title,
      description: data.description,
      propertyTypeId: Number(data.propertyTypeId),
      category: data.category || 'Residential',
      listingPurpose: data.listingPurpose || 'Buy',
      featured: Boolean(data.featured),
      price: Number(data.price),
      locationId: Number(data.locationId),
      bedrooms: Number(data.bedrooms) || 0,
      bathrooms: Number(data.bathrooms) || 0,
      areaSqFt: Number(data.areaSqFt),
      furnishingStatus: data.furnishingStatus || 'Semi-Furnished',
      agentId: Number(data.agentId),
      status: data.status || 'Available',
      listingDate: data.listingDate || new Date().toISOString().split('T')[0]
    });

    const imageUrl = data.imageUrl || 'images/property-apartment.jpg';
    window.DB.insertRecord('PropertyImages', {
      propertyId: newProp.id,
      imageUrl,
      isPrimary: true
    });

    if (Array.isArray(data.amenityIds)) {
      data.amenityIds.forEach((aid) => {
        window.DB.insertRecord('PropertyAmenities', {
          propertyId: newProp.id,
          amenityId: Number(aid)
        });
      });
    }
    return newProp;
  },

  updateProperty(propertyId, data) {
    const updated = window.DB.updateRecord('Properties', propertyId, {
      title: data.title,
      description: data.description,
      propertyTypeId: Number(data.propertyTypeId),
      category: data.category,
      listingPurpose: data.listingPurpose || 'Buy',
      price: Number(data.price),
      locationId: Number(data.locationId),
      bedrooms: Number(data.bedrooms) || 0,
      bathrooms: Number(data.bathrooms) || 0,
      areaSqFt: Number(data.areaSqFt),
      furnishingStatus: data.furnishingStatus,
      status: data.status
    });

    if (data.imageUrl) {
      const imgs = window.DB.getTable('PropertyImages');
      const primary = imgs.find((i) => Number(i.propertyId) === Number(propertyId) && i.isPrimary);
      if (primary) {
        window.DB.updateRecord('PropertyImages', primary.id, { imageUrl: data.imageUrl });
      } else {
        window.DB.insertRecord('PropertyImages', { propertyId: Number(propertyId), imageUrl: data.imageUrl, isPrimary: true });
      }
    }

    if (Array.isArray(data.amenityIds)) {
      const existingPA = window.DB.getTable('PropertyAmenities').filter((pa) => Number(pa.propertyId) !== Number(propertyId));
      let nextId = existingPA.length ? Math.max(...existingPA.map((r) => r.id)) + 1 : 1;
      data.amenityIds.forEach((aid) => {
        existingPA.push({ id: nextId++, propertyId: Number(propertyId), amenityId: Number(aid) });
      });
      window.DB.saveTable('PropertyAmenities', existingPA);
    }

    return updated;
  },

  deleteProperty(propertyId) {
    const id = Number(propertyId);
    window.DB.deleteRecord('Properties', id);
    ['PropertyImages', 'PropertyAmenities', 'Favorites', 'Enquiries', 'SiteVisits', 'Bookings', 'Reviews'].forEach((tbl) => {
      const rows = window.DB.getTable(tbl).filter((r) => Number(r.propertyId) !== id);
      window.DB.saveTable(tbl, rows);
    });
  }
};
