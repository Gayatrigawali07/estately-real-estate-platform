/**
 * js/site-visits.js
 * Site Visit Scheduling & Status Management
 */

window.SiteVisitsModule = {
  schedule({ userId, propertyId, visitDate, visitTime, notes }) {
    const props = window.DB.getEnrichedProperties();
    const prop = props.find((p) => Number(p.id) === Number(propertyId));
    const visit = window.DB.insertRecord('SiteVisits', {
      userId: Number(userId),
      propertyId: Number(propertyId),
      visitDate,
      visitTime,
      notes: (notes || '').trim(),
      status: 'Pending',
      createdAt: new Date().toISOString().split('T')[0]
    });

    if (prop && prop.agentUserId) {
      window.DB.addNotification(
        prop.agentUserId,
        'New Site Visit Request',
        `Site visit requested for ${prop.title} on ${visitDate} at ${visitTime}.`
      );
    }
    return visit;
  },

  updateStatus(visitId, status) {
    const updated = window.DB.updateRecord('SiteVisits', visitId, { status });
    if (updated) {
      window.DB.addNotification(
        updated.userId,
        `Site Visit ${status}`,
        `Your site visit on ${updated.visitDate} (${updated.visitTime}) is now ${status}.`
      );
    }
    return updated;
  }
};
