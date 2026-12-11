/**
 * js/auth.js
 * ESTATELY – Frontend Authentication & Shared Navbar/Footer Components
 * NOTE: Frontend-only authentication uses LocalStorage for demo only (not production-secure).
 */

(function () {
  const SESSION_KEY = 'estately_active_session';

  function getCurrentUser() {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try {
      const session = JSON.parse(raw);
      const users = window.DB.getTable('Users');
      const user = users.find((u) => Number(u.id) === Number(session.userId));
      if (!user || user.status !== 'Active') {
        localStorage.removeItem(SESSION_KEY);
        return null;
      }
      const roles = window.DB.getTable('Roles');
      const role = roles.find((r) => Number(r.id) === Number(user.roleId));
      return { ...user, roleName: role ? role.name : 'Customer' };
    } catch {
      return null;
    }
  }

  function login(email, password) {
    const users = window.DB.getTable('Users');
    const user = users.find(
      (u) => u.email.toLowerCase() === String(email).trim().toLowerCase() && u.password === password
    );
    if (!user) return { ok: false, message: 'Invalid email or password.' };
    if (user.status !== 'Active') return { ok: false, message: 'Account is currently inactive. Contact Admin.' };

    const roles = window.DB.getTable('Roles');
    const role = roles.find((r) => Number(r.id) === Number(user.roleId));
    const roleName = role ? role.name : 'Customer';

    localStorage.setItem(SESSION_KEY, JSON.stringify({
      userId: user.id,
      roleId: user.roleId,
      roleName,
      loggedInAt: new Date().toISOString()
    }));

    return { ok: true, user: { ...user, roleName } };
  }

  function register({ fullName, email, phone, city, password, roleId }) {
    const users = window.DB.getTable('Users');
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) return { ok: false, message: 'An account with this email already exists.' };

    const chosenRoleId = Number(roleId) === 2 ? 2 : 3;
    const newUser = window.DB.insertRecord('Users', {
      roleId: chosenRoleId,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: (city || 'Pune').trim(),
      password,
      status: 'Active',
      createdAt: new Date().toISOString().split('T')[0]
    });

    if (chosenRoleId === 2) {
      window.DB.insertRecord('Agents', {
        userId: newUser.id,
        licenseNo: 'RERA-NEW-' + (10000 + newUser.id),
        specialization: 'Residential & Luxury Advisory',
        experienceYears: 2,
        rating: 4.5,
        bio: 'Newly onboarded Estately certified advisor.'
      });
    }

    window.DB.addNotification(newUser.id, 'Welcome to ESTATELY', 'Your account is ready. Explore curated properties and smart recommendations.');
    return login(email, password);
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = 'login.html';
  }

  function getDashboardUrl(roleName) {
    if (roleName === 'Admin') return 'admin-dashboard.html';
    if (roleName === 'Agent') return 'agent-dashboard.html';
    return 'user-dashboard.html';
  }

  function requireAuth(allowedRoles = []) {
    const user = getCurrentUser();
    if (!user) {
      window.location.href = 'login.html';
      return null;
    }
    if (allowedRoles.length && !allowedRoles.includes(user.roleName)) {
      window.location.href = getDashboardUrl(user.roleName);
      return null;
    }
    return user;
  }

  function renderPublicNavbar(activePage = '') {
    const header = document.getElementById('mainNavbar');
    if (!header) return;
    const user = getCurrentUser();
    const dashUrl = user ? getDashboardUrl(user.roleName) : 'login.html';

    header.innerHTML = `
      <nav class="navbar navbar-expand-xl navbar-luxury sticky-top">
        <div class="container">
          <a class="navbar-brand-logo" href="index.html">
            <span class="brand-mark"><i class="bi bi-buildings"></i></span>
            <span>ESTATELY</span>
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav mx-auto gap-1">
              <li class="nav-item"><a class="nav-link ${activePage === 'home' ? 'active' : ''}" href="index.html">Home</a></li>
              <li class="nav-item"><a class="nav-link ${activePage === 'about' ? 'active' : ''}" href="about.html">About</a></li>
              <li class="nav-item"><a class="nav-link ${activePage === 'properties' ? 'active' : ''}" href="properties.html">Properties</a></li>
              <li class="nav-item"><a class="nav-link ${activePage === 'buy' ? 'active' : ''}" href="properties.html?purpose=Buy">Buy</a></li>
              <li class="nav-item"><a class="nav-link ${activePage === 'rent' ? 'active' : ''}" href="properties.html?purpose=Rent">Rent</a></li>
              <li class="nav-item"><a class="nav-link" href="about.html#agentsDirectory">Agents</a></li>
              <li class="nav-item"><a class="nav-link ${activePage === 'contact' ? 'active' : ''}" href="contact.html">Contact</a></li>
            </ul>
            <div class="d-flex align-items-center gap-2 mt-3 mt-xl-0">
              ${user ? `
                <div class="dropdown">
                  <button class="btn btn-outline-royal dropdown-toggle d-flex align-items-center gap-2" type="button" data-bs-toggle="dropdown">
                    <i class="bi bi-person-circle"></i>
                    <span>${window.DB.escapeHtml(user.fullName.split(' ')[0])} (${user.roleName})</span>
                  </button>
                  <ul class="dropdown-menu dropdown-menu-end shadow-sm">
                    <li><a class="dropdown-item" href="${dashUrl}"><i class="bi bi-speedometer2 me-2"></i>My Dashboard</a></li>
                    <li><a class="dropdown-item" href="favourites.html"><i class="bi bi-heart me-2"></i>Favourites</a></li>
                    <li><a class="dropdown-item" href="enquiries.html"><i class="bi bi-chat-dots me-2"></i>Enquiries</a></li>
                    <li><a class="dropdown-item" href="site-visits.html"><i class="bi bi-calendar-check me-2"></i>Site Visits</a></li>
                    <li><a class="dropdown-item" href="bookings.html"><i class="bi bi-bookmark-check me-2"></i>Bookings</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><button class="dropdown-item text-danger" id="navLogoutBtn"><i class="bi bi-box-arrow-right me-2"></i>Logout</button></li>
                  </ul>
                </div>
              ` : `
                <a href="login.html" class="nav-link fw-semibold px-2 ${activePage === 'login' ? 'text-royal' : ''}">Login</a>
                <a href="register.html" class="nav-link fw-semibold px-2 ${activePage === 'register' ? 'text-royal' : ''}">Register</a>
                <a href="properties.html" class="btn btn-royal btn-sm px-3">Get Started</a>
              `}
            </div>
          </div>
        </div>
      </nav>
    `;

    const logoutBtn = document.getElementById('navLogoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);
  }

  function renderPublicFooter() {
    const footer = document.getElementById('mainFooter');
    if (!footer) return;
    const settings = window.DB.getTable('WebsiteSettings');
    footer.innerHTML = `
      <footer class="footer-luxury mt-5">
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-4">
              <a class="navbar-brand-logo mb-2" href="index.html">
                <span class="brand-mark"><i class="bi bi-buildings"></i></span>
                <span>${window.DB.escapeHtml(settings.siteName || 'ESTATELY')}</span>
              </a>
              <p class="small fw-semibold text-gold mb-2">${window.DB.escapeHtml(settings.tagline || 'Find Your Place. Define Your Lifestyle.')}</p>
              <p class="text-muted small mb-3">Curated luxury residences, designer villas, and Grade-A commercial spaces across India’s premier metropolitan corridors.</p>
              <div class="d-flex gap-2">
                <a href="https://instagram.com" target="_blank" rel="noopener" class="btn btn-sm btn-light border rounded-circle" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
                <a href="https://linkedin.com" target="_blank" rel="noopener" class="btn btn-sm btn-light border rounded-circle" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
                <a href="https://facebook.com" target="_blank" rel="noopener" class="btn btn-sm btn-light border rounded-circle" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
                <a href="https://youtube.com" target="_blank" rel="noopener" class="btn btn-sm btn-light border rounded-circle" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
              </div>
            </div>
            <div class="col-6 col-lg-2">
              <h6>Quick Links</h6>
              <a href="index.html">Home</a>
              <a href="about.html">About Us</a>
              <a href="properties.html">All Properties</a>
              <a href="about.html#agentsDirectory">Our Agents</a>
              <a href="contact.html">Contact Us</a>
            </div>
            <div class="col-6 col-lg-2">
              <h6>Categories</h6>
              <a href="properties.html?type=1">Luxury Apartments</a>
              <a href="properties.html?type=2">Designer Villas</a>
              <a href="properties.html?type=6">Independent Houses</a>
              <a href="properties.html?type=4">Commercial</a>
              <a href="properties.html?purpose=Rent">Rentals</a>
            </div>
            <div class="col-lg-4">
              <h6>Contact &amp; Newsletter</h6>
              <p class="small text-muted mb-1"><i class="bi bi-geo-alt text-gold me-2"></i>${window.DB.escapeHtml(settings.headquarters || 'One BKC, Mumbai')}</p>
              <p class="small text-muted mb-1"><i class="bi bi-telephone text-gold me-2"></i>${window.DB.escapeHtml(settings.contactPhone || '+91 22 4890 7700')}</p>
              <p class="small text-muted mb-3"><i class="bi bi-envelope text-gold me-2"></i>${window.DB.escapeHtml(settings.contactEmail || 'concierge@estately.in')}</p>
              <form id="footerNewsletterForm" class="input-group input-group-sm">
                <input type="email" class="form-control" id="newsletterEmail" placeholder="Subscribe for luxury alerts" required>
                <button class="btn btn-royal" type="submit">Subscribe</button>
              </form>
            </div>
          </div>
          <hr class="my-4">
          <div class="d-flex flex-column flex-md-row justify-content-between align-items-center small text-muted gap-2">
            <span>&copy; 2026 ${window.DB.escapeHtml(settings.siteName || 'ESTATELY')} – Premium Real Estate. All rights reserved.</span>
            <span>Frontend-only demonstration platform powered by LocalStorage &amp; simulated AI insights.</span>
          </div>
        </div>
      </footer>
    `;

    document.getElementById('footerNewsletterForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      if (!emailInput.value.trim()) return;
      window.DB.showToast('Subscribed to ESTATELY luxury property alerts!', 'success');
      e.target.reset();
    });
  }

  window.Auth = {
    getCurrentUser,
    login,
    register,
    logout,
    getDashboardUrl,
    requireAuth,
    renderPublicNavbar,
    renderPublicFooter
  };
})();
