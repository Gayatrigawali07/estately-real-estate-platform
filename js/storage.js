/**
 * js/storage.js
 * ESTATELY – LocalStorage Persistence Layer, Relational Helpers & Bootstrap Confirm Modal
 */

(function () {
  const STORAGE_PREFIX = 'estately_db_v1_';
  const TABLES = [
    'Roles', 'Users', 'Agents', 'Properties', 'PropertyTypes',
    'PropertyImages', 'Locations', 'Amenities', 'PropertyAmenities',
    'Favorites', 'Enquiries', 'SiteVisits', 'Bookings', 'Payments',
    'Reviews', 'Notifications', 'WebsiteSettings'
  ];

  function initDatabase() {
    if (!window.SEED_DATA) return;
    TABLES.forEach((table) => {
      const key = STORAGE_PREFIX + table;
      if (localStorage.getItem(key) === null) {
        localStorage.setItem(key, JSON.stringify(window.SEED_DATA[table]));
      }
    });
  }

  function getTable(tableName) {
    const raw = localStorage.getItem(STORAGE_PREFIX + tableName);
    if (!raw) return Array.isArray(window.SEED_DATA?.[tableName]) ? [] : {};
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  function saveTable(tableName, data) {
    localStorage.setItem(STORAGE_PREFIX + tableName, JSON.stringify(data));
  }

  function getNextId(tableName) {
    const rows = getTable(tableName);
    if (!Array.isArray(rows) || rows.length === 0) return 1;
    return Math.max(...rows.map((r) => Number(r.id) || 0)) + 1;
  }

  function insertRecord(tableName, record) {
    const rows = getTable(tableName);
    const newRecord = { id: getNextId(tableName), ...record };
    rows.push(newRecord);
    saveTable(tableName, rows);
    return newRecord;
  }

  function updateRecord(tableName, id, updates) {
    const rows = getTable(tableName);
    const idx = rows.findIndex((r) => Number(r.id) === Number(id));
    if (idx === -1) return null;
    rows[idx] = { ...rows[idx], ...updates };
    saveTable(tableName, rows);
    return rows[idx];
  }

  function deleteRecord(tableName, id) {
    const rows = getTable(tableName);
    const filtered = rows.filter((r) => Number(r.id) !== Number(id));
    saveTable(tableName, filtered);
    return filtered.length < rows.length;
  }

  function resetDatabase() {
    TABLES.forEach((table) => localStorage.removeItem(STORAGE_PREFIX + table));
    initDatabase();
  }

  function formatINR(amount, purpose = 'Buy') {
    const num = Number(amount) || 0;
    let formatted = '';
    if (num >= 10000000) {
      formatted = '₹' + (num / 10000000).toFixed(2).replace(/\.00$/, '') + ' Cr';
    } else if (num >= 100000) {
      formatted = '₹' + (num / 100000).toFixed(2).replace(/\.00$/, '') + ' L';
    } else {
      formatted = '₹' + num.toLocaleString('en-IN');
    }
    return purpose === 'Rent' ? formatted + '/mo' : formatted;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container-custom');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container-custom';
      document.body.appendChild(container);
    }
    const bgMap = {
      success: 'bg-success text-white',
      danger: 'bg-danger text-white',
      warning: 'bg-warning text-dark',
      info: 'bg-primary text-white'
    };
    const toastEl = document.createElement('div');
    toastEl.className = `toast align-items-center ${bgMap[type] || bgMap.success} border-0 show shadow-lg mb-2`;
    toastEl.setAttribute('role', 'alert');
    toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body fw-medium">${escapeHtml(message)}</div>
        <button type="button" class="btn-close ${type === 'warning' ? '' : 'btn-close-white'} me-2 m-auto" aria-label="Close"></button>
      </div>
    `;
    toastEl.querySelector('.btn-close').addEventListener('click', () => toastEl.remove());
    container.appendChild(toastEl);
    setTimeout(() => toastEl.remove(), 3800);
  }

  // Bootstrap Confirmation Modal (replaces native confirm())
  function confirmAction(title, message, onConfirm) {
    let modalEl = document.getElementById('estatelyConfirmModal');
    if (!modalEl) {
      modalEl = document.createElement('div');
      modalEl.id = 'estatelyConfirmModal';
      modalEl.className = 'modal fade';
      modalEl.tabIndex = -1;
      modalEl.innerHTML = `
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title fw-bold" id="estatelyConfirmTitle">Confirm</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body" id="estatelyConfirmMsg"></div>
            <div class="modal-footer">
              <button type="button" class="btn btn-light" data-bs-dismiss="modal">Cancel</button>
              <button type="button" class="btn btn-danger" id="estatelyConfirmOk">Confirm</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modalEl);
    }
    document.getElementById('estatelyConfirmTitle').textContent = title;
    document.getElementById('estatelyConfirmMsg').textContent = message;
    const okBtn = document.getElementById('estatelyConfirmOk');
    const newOkBtn = okBtn.cloneNode(true);
    okBtn.parentNode.replaceChild(newOkBtn, okBtn);
    const bsModal = new bootstrap.Modal(modalEl);
    newOkBtn.addEventListener('click', () => {
      bsModal.hide();
      onConfirm();
    });
    bsModal.show();
  }

  function addNotification(userId, title, message) {
    return insertRecord('Notifications', {
      userId: Number(userId),
      title,
      message,
      isRead: false,
      createdAt: new Date().toISOString().split('T')[0]
    });
  }

  function getEnrichedProperties() {
    const properties = getTable('Properties');
    const locations = getTable('Locations');
    const types = getTable('PropertyTypes');
    const agents = getTable('Agents');
    const users = getTable('Users');
    const images = getTable('PropertyImages');
    const propAmenities = getTable('PropertyAmenities');
    const amenities = getTable('Amenities');

    return properties.map((p) => {
      const location = locations.find((l) => Number(l.id) === Number(p.locationId)) || {};
      const type = types.find((t) => Number(t.id) === Number(p.propertyTypeId)) || {};
      const agent = agents.find((a) => Number(a.id) === Number(p.agentId)) || {};
      const agentUser = users.find((u) => Number(u.id) === Number(agent.userId)) || {};
      const propImgs = images.filter((img) => Number(img.propertyId) === Number(p.id));
      const primaryImg = (propImgs.find((i) => i.isPrimary) || propImgs[0] || {}).imageUrl || 'images/property-apartment.jpg';
      const amenityIds = propAmenities.filter((pa) => Number(pa.propertyId) === Number(p.id)).map((pa) => Number(pa.amenityId));
      const propAmenityObjs = amenities.filter((a) => amenityIds.includes(Number(a.id)));

      return {
        ...p,
        listingPurpose: p.listingPurpose || 'Buy',
        locationName: location.area || 'Prime Zone',
        city: location.city || 'Pune',
        state: location.state || 'Maharashtra',
        avgPricePerSqFt: location.avgPricePerSqFt || 15000,
        typeName: type.name || 'Apartment',
        agentName: agentUser.fullName || 'Estately Advisor',
        agentEmail: agentUser.email || 'concierge@estately.in',
        agentPhone: agentUser.phone || '+91 22 4890 7700',
        agentLicense: agent.licenseNo || 'RERA-VERIFIED',
        agentRating: agent.rating || 4.8,
        agentUserId: agent.userId || 2,
        primaryImage: primaryImg,
        images: propImgs.length ? propImgs.map((i) => i.imageUrl) : [primaryImg],
        amenities: propAmenityObjs,
        amenityIds
      };
    });
  }

  initDatabase();

  window.DB = {
    getTable,
    saveTable,
    getNextId,
    insertRecord,
    updateRecord,
    deleteRecord,
    resetDatabase,
    formatINR,
    showToast,
    confirmAction,
    escapeHtml,
    addNotification,
    getEnrichedProperties
  };
})();
