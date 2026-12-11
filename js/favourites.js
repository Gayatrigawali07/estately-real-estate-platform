/**
 * js/favourites.js
 * Favourite Toggle & Retrieval Logic (LocalStorage Favorites table)
 */

window.FavouritesModule = {
  isFavourite(propertyId) {
    const user = window.Auth.getCurrentUser();
    if (!user) return false;
    const favs = window.DB.getTable('Favorites');
    return favs.some((f) => Number(f.userId) === Number(user.id) && Number(f.propertyId) === Number(propertyId));
  },

  toggle(propertyId, btnEl = null) {
    const user = window.Auth.getCurrentUser();
    if (!user) {
      window.DB.showToast('Please login to save favourite properties.', 'warning');
      setTimeout(() => { window.location.href = 'login.html'; }, 900);
      return false;
    }

    const favs = window.DB.getTable('Favorites');
    const existing = favs.find((f) => Number(f.userId) === Number(user.id) && Number(f.propertyId) === Number(propertyId));

    if (existing) {
      window.DB.deleteRecord('Favorites', existing.id);
      if (btnEl) {
        btnEl.classList.remove('active');
        btnEl.innerHTML = '<i class="bi bi-heart"></i>';
      }
      window.DB.showToast('Removed from your favourites.', 'info');
      return false;
    } else {
      window.DB.insertRecord('Favorites', {
        userId: user.id,
        propertyId: Number(propertyId),
        createdAt: new Date().toISOString().split('T')[0]
      });
      if (btnEl) {
        btnEl.classList.add('active');
        btnEl.innerHTML = '<i class="bi bi-heart-fill"></i>';
      }
      window.DB.showToast('Added to your favourites!', 'success');
      return true;
    }
  },

  getUserFavouriteProperties(userId) {
    const favs = window.DB.getTable('Favorites').filter((f) => Number(f.userId) === Number(userId));
    const favPropIds = favs.map((f) => Number(f.propertyId));
    return window.DB.getEnrichedProperties().filter((p) => favPropIds.includes(Number(p.id)));
  }
};
