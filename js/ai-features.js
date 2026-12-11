/**
 * js/ai-features.js
 * ESTATELY – Simulated Frontend Intelligence (No external AI/ML APIs)
 * 1. Smart Property Recommendations
 * 2. Interactive Property Price Estimator
 * 3. Smart Property Matching
 */

window.AIFeatures = {
  getRecommendations(prefs = {}, limit = 3) {
    const properties = window.DB.getEnrichedProperties().filter((p) => p.status === 'Available');
    const prefCity = (prefs.city || '').toLowerCase();
    const prefBudget = Number(prefs.budget) || 0;
    const prefTypeId = Number(prefs.propertyTypeId) || 0;
    const prefBeds = prefs.bedrooms !== '' && prefs.bedrooms !== undefined ? Number(prefs.bedrooms) : null;

    const scored = properties.map((p) => {
      let score = 40;
      if (prefCity && p.city.toLowerCase() === prefCity) score += 25;
      else if (prefCity && p.locationName.toLowerCase().includes(prefCity)) score += 20;

      if (prefTypeId && Number(p.propertyTypeId) === prefTypeId) score += 15;

      if (prefBudget > 0) {
        const diffRatio = Math.abs(p.price - prefBudget) / prefBudget;
        if (diffRatio <= 0.15) score += 15;
        else if (diffRatio <= 0.35) score += 8;
      }

      if (prefBeds !== null && Number(p.bedrooms) === prefBeds) score += 5;

      return { ...p, matchScore: Math.min(99, score) };
    });

    scored.sort((a, b) => b.matchScore - a.matchScore);
    return scored.slice(0, limit);
  },

  estimatePrice({ locationId, propertyTypeId, areaSqFt, bedrooms, furnishingStatus }) {
    const locations = window.DB.getTable('Locations');
    const types = window.DB.getTable('PropertyTypes');
    const loc = locations.find((l) => Number(l.id) === Number(locationId)) || { avgPricePerSqFt: 15000, area: 'Prime Zone', city: 'Pune' };
    const typeObj = types.find((t) => Number(t.id) === Number(propertyTypeId)) || { name: 'Apartment' };

    const typeMultipliers = { 1: 1.00, 2: 1.24, 3: 1.38, 4: 1.18, 5: 0.78, 6: 1.20 };
    const furnishingMultipliers = { 'Furnished': 1.12, 'Semi-Furnished': 1.05, 'Unfurnished': 1.00 };

    const area = Math.max(300, Number(areaSqFt) || 1500);
    const beds = Math.max(0, Number(bedrooms) || 0);
    const baseRate = Number(loc.avgPricePerSqFt) || 15000;
    const typeFactor = typeMultipliers[Number(propertyTypeId)] || 1.0;
    const furnishFactor = furnishingMultipliers[furnishingStatus] || 1.0;
    const bedroomPremium = 1 + (beds * 0.025);

    const estimated = Math.round(area * baseRate * typeFactor * furnishFactor * bedroomPremium);
    const lowRange = Math.round(estimated * 0.93);
    const highRange = Math.round(estimated * 1.07);
    const pricePerSqFt = Math.round(estimated / area);

    return {
      estimated,
      lowRange,
      highRange,
      pricePerSqFt,
      locationLabel: `${loc.area}, ${loc.city}`,
      summary: `${area.toLocaleString('en-IN')} sq.ft ${typeObj.name} (${furnishingStatus}) @ base ₹${baseRate.toLocaleString('en-IN')}/sq.ft × ${typeFactor}x type × ${furnishFactor}x furnishing`
    };
  },

  getSmartMatches(criteria = {}, limit = 3) {
    return this.getRecommendations({
      city: criteria.city || criteria.query || '',
      budget: criteria.maxPrice || criteria.minPrice || 0,
      propertyTypeId: criteria.propertyTypeId || 0,
      bedrooms: criteria.bedrooms
    }, limit);
  }
};
