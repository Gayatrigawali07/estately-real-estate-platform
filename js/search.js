/**
 * js/search.js
 * ESTATELY – Property Search, Multi-Criteria Filtering (incl. Buy/Rent, Baths, Location, Status), Sorting, Pagination
 */

window.SearchModule = {
  filterAndSort(criteria = {}) {
    let list = window.DB.getEnrichedProperties();

    const query = (criteria.query || '').trim().toLowerCase();
    if (query) {
      list = list.filter((p) =>
        p.title.toLowerCase().includes(query) ||
        p.city.toLowerCase().includes(query) ||
        p.locationName.toLowerCase().includes(query) ||
        p.state.toLowerCase().includes(query)
      );
    }

    if (criteria.purpose) {
      list = list.filter((p) => (p.listingPurpose || 'Buy').toLowerCase() === criteria.purpose.toLowerCase());
    }

    if (criteria.city) {
      list = list.filter((p) => p.city.toLowerCase() === criteria.city.toLowerCase());
    }

    if (criteria.locationId) {
      list = list.filter((p) => Number(p.locationId) === Number(criteria.locationId));
    }

    if (criteria.propertyTypeId) {
      list = list.filter((p) => Number(p.propertyTypeId) === Number(criteria.propertyTypeId));
    }

    if (criteria.minPrice) {
      list = list.filter((p) => Number(p.price) >= Number(criteria.minPrice));
    }

    if (criteria.maxPrice) {
      list = list.filter((p) => Number(p.price) <= Number(criteria.maxPrice));
    }

    if (criteria.bedrooms !== undefined && criteria.bedrooms !== '') {
      const beds = Number(criteria.bedrooms);
      if (beds >= 4) list = list.filter((p) => Number(p.bedrooms) >= 4);
      else list = list.filter((p) => Number(p.bedrooms) === beds);
    }

    if (criteria.bathrooms !== undefined && criteria.bathrooms !== '') {
      const baths = Number(criteria.bathrooms);
      if (baths >= 4) list = list.filter((p) => Number(p.bathrooms) >= 4);
      else list = list.filter((p) => Number(p.bathrooms) >= baths);
    }

    if (criteria.furnishingStatus) {
      list = list.filter((p) => p.furnishingStatus === criteria.furnishingStatus);
    }

    if (criteria.status) {
      list = list.filter((p) => p.status === criteria.status);
    }

    const sortBy = criteria.sortBy || 'newest';
    if (sortBy === 'price_asc') {
      list.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === 'price_desc') {
      list.sort((a, b) => Number(b.price) - Number(a.price));
    } else {
      list.sort((a, b) => new Date(b.listingDate) - new Date(a.listingDate));
    }

    return list;
  },

  paginate(items, page = 1, perPage = 6) {
    const totalItems = items.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
    const currentPage = Math.min(Math.max(1, Number(page)), totalPages);
    const start = (currentPage - 1) * perPage;
    return {
      items: items.slice(start, start + perPage),
      totalItems,
      totalPages,
      currentPage
    };
  }
};
