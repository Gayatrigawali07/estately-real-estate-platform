/**
 * js/dashboard.js
 * Shared Dashboard Chrome (Sidebar, Topbar, Notifications, CSS Charts)
 */

window.DashboardUI = {
  initShell({ user, roleLabel, navItems, activeSection, onSectionChange }) {
    const sidebarNav = document.getElementById('sidebarNav');
    const topbarUser = document.getElementById('topbarUser');
    const sidebar = document.getElementById('dashboardSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    const toggleBtn = document.getElementById('sidebarToggleBtn');

    if (sidebarNav) {
      sidebarNav.innerHTML = navItems.map((item) => {
        if (item.type === 'label') {
          return `<div class="sidebar-section-label">${window.DB.escapeHtml(item.text)}</div>`;
        }
        return `
          <button type="button" class="sidebar-link ${item.id === activeSection ? 'active' : ''}" data-section="${item.id}">
            <i class="bi ${item.icon}"></i>
            <span>${window.DB.escapeHtml(item.label)}</span>
          </button>
        `;
      }).join('') + `
        <hr class="my-3">
        <button type="button" class="sidebar-link text-danger" id="sidebarLogoutBtn">
          <i class="bi bi-box-arrow-right text-danger"></i>
          <span>Logout</span>
        </button>
      `;

      document.getElementById('sidebarLogoutBtn')?.addEventListener('click', window.Auth.logout);

      sidebarNav.querySelectorAll('[data-section]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sidebarNav.querySelectorAll('.sidebar-link').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          onSectionChange(btn.dataset.section);
          if (sidebar && window.innerWidth < 992) {
            sidebar.classList.remove('open');
            backdrop?.classList.remove('show');
          }
        });
      });
    }

    if (topbarUser) {
      const unreadCount = window.DB.getTable('Notifications')
        .filter((n) => Number(n.userId) === Number(user.id) && !n.isRead).length;

      topbarUser.innerHTML = `
        <div class="d-flex align-items-center gap-3">
          <a href="index.html" class="btn btn-sm btn-outline-royal d-none d-sm-inline-flex align-items-center gap-1">
            <i class="bi bi-globe"></i> Public Site
          </a>
          <button type="button" class="btn btn-light position-relative border" id="topbarNotifBtn" title="Notifications">
            <i class="bi bi-bell"></i>
            ${unreadCount > 0 ? `<span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">${unreadCount}</span>` : ''}
          </button>
          <div class="dropdown">
            <button class="btn btn-light border dropdown-toggle d-flex align-items-center gap-2" type="button" data-bs-toggle="dropdown">
              <i class="bi bi-person-circle text-royal"></i>
              <span class="fw-semibold small d-none d-md-inline">${window.DB.escapeHtml(user.fullName)}</span>
              <span class="badge bg-lavender-soft text-royal">${window.DB.escapeHtml(roleLabel)}</span>
            </button>
            <ul class="dropdown-menu dropdown-menu-end shadow-sm">
              <li><button class="dropdown-item" id="dropdownProfileBtn"><i class="bi bi-person me-2"></i>My Profile</button></li>
              <li><a class="dropdown-item" href="properties.html"><i class="bi bi-houses me-2"></i>Browse Properties</a></li>
              <li><hr class="dropdown-divider"></li>
              <li><button class="dropdown-item text-danger" id="dashboardLogoutBtn"><i class="bi bi-box-arrow-right me-2"></i>Logout</button></li>
            </ul>
          </div>
        </div>
      `;

      document.getElementById('dashboardLogoutBtn')?.addEventListener('click', window.Auth.logout);
      document.getElementById('dropdownProfileBtn')?.addEventListener('click', () => {
        const profileTab = sidebarNav?.querySelector('[data-section="profile"]');
        if (profileTab) profileTab.click();
      });
      document.getElementById('topbarNotifBtn')?.addEventListener('click', () => {
        const notifTab = sidebarNav?.querySelector('[data-section="notifications"]');
        if (notifTab) notifTab.click();
      });
    }

    if (toggleBtn && sidebar && backdrop) {
      toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        backdrop.classList.toggle('show');
      });
      backdrop.addEventListener('click', () => {
        sidebar.classList.remove('open');
        backdrop.classList.remove('show');
      });
    }
  },

  renderBarChart(containerId, items) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const maxVal = Math.max(1, ...items.map((i) => i.value));
    const colors = ['', 'gold', 'lavender', '', 'gold', 'lavender'];

    el.innerHTML = `
      <div class="css-chart-bar-wrap">
        ${items.map((item, idx) => {
          const pct = Math.max(10, Math.round((item.value / maxVal) * 100));
          return `
            <div class="css-chart-col">
              <div class="css-chart-val">${item.value}</div>
              <div class="css-chart-bar ${colors[idx % colors.length]}" style="height: ${pct}%;"></div>
              <div class="css-chart-lbl">${window.DB.escapeHtml(item.label)}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  renderNotificationsPanel(userId) {
    const notifs = window.DB.getTable('Notifications')
      .filter((n) => Number(n.userId) === Number(userId))
      .sort((a, b) => b.id - a.id);

    if (!notifs.length) {
      return `<div class="empty-state-box"><i class="bi bi-bell-slash"></i><h5 class="fw-bold">No Notifications</h5><p class="text-muted mb-0">You are all caught up.</p></div>`;
    }

    return `
      <div class="panel-card">
        <div class="panel-card-header">
          <h5 class="mb-0 fw-bold">Notifications</h5>
          <button class="btn btn-sm btn-outline-royal" id="markAllReadBtn">Mark All Read</button>
        </div>
        <div class="list-group list-group-flush">
          ${notifs.map((n) => `
            <div class="list-group-item d-flex justify-content-between align-items-start py-3 ${n.isRead ? '' : 'bg-lavender-soft'}">
              <div>
                <div class="fw-bold text-dark">${window.DB.escapeHtml(n.title)} ${n.isRead ? '' : '<span class="badge bg-primary ms-1">New</span>'}</div>
                <div class="small text-muted">${window.DB.escapeHtml(n.message)}</div>
              </div>
              <small class="text-muted">${window.DB.escapeHtml(n.createdAt)}</small>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
};
