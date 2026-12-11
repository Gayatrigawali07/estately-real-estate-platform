/**
 * js/bookings.js
 * Property Bookings & Demo Payments (1:1 Booking -> Payment)
 */

window.BookingsModule = {
  create({ userId, propertyId, tokenAmount, paymentMethod, notes }) {
    const props = window.DB.getEnrichedProperties();
    const prop = props.find((p) => Number(p.id) === Number(propertyId));
    if (!prop) return null;

    const booking = window.DB.insertRecord('Bookings', {
      userId: Number(userId),
      propertyId: Number(propertyId),
      bookingDate: new Date().toISOString().split('T')[0],
      tokenAmount: Number(tokenAmount) || 500000,
      status: 'Pending',
      notes: (notes || 'Token reservation submitted').trim()
    });

    window.DB.insertRecord('Payments', {
      bookingId: booking.id,
      amount: booking.tokenAmount,
      paymentMethod: paymentMethod || 'RTGS / NEFT (Demo)',
      paymentStatus: 'Pending',
      transactionRef: 'AUR-TXN-' + Math.floor(10000 + Math.random() * 90000),
      paymentDate: new Date().toISOString().split('T')[0]
    });

    if (prop.agentUserId) {
      window.DB.addNotification(
        prop.agentUserId,
        'New Booking Reservation',
        `A booking request of ${window.DB.formatINR(booking.tokenAmount)} was placed for ${prop.title}.`
      );
    }
    return booking;
  },

  updateStatus(bookingId, status) {
    const updated = window.DB.updateRecord('Bookings', bookingId, { status });
    if (updated) {
      if (status === 'Confirmed') {
        window.DB.updateRecord('Properties', updated.propertyId, { status: 'Booked' });
      } else if (status === 'Cancelled') {
        window.DB.updateRecord('Properties', updated.propertyId, { status: 'Available' });
      }
      window.DB.addNotification(
        updated.userId,
        `Booking ${status}`,
        `Your booking #${updated.id} status has been updated to ${status}.`
      );
    }
    return updated;
  },

  updatePaymentStatus(paymentId, paymentStatus) {
    return window.DB.updateRecord('Payments', paymentId, { paymentStatus });
  }
};
