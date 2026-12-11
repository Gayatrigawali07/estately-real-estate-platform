/**
 * js/enquiries.js
 * Enquiry Creation, Reply, and Retrieval Helpers
 */

window.EnquiriesModule = {
  create({ userId, propertyId, subject, message }) {
    const props = window.DB.getEnrichedProperties();
    const prop = props.find((p) => Number(p.id) === Number(propertyId));
    const enquiry = window.DB.insertRecord('Enquiries', {
      userId: Number(userId),
      propertyId: Number(propertyId),
      subject: subject.trim(),
      message: message.trim(),
      status: 'Pending',
      reply: '',
      createdAt: new Date().toISOString().split('T')[0]
    });

    if (prop && prop.agentUserId) {
      window.DB.addNotification(
        prop.agentUserId,
        'New Property Enquiry',
        `New enquiry received for ${prop.title}: "${subject.trim()}"`
      );
    }
    return enquiry;
  },

  reply(enquiryId, replyText) {
    const updated = window.DB.updateRecord('Enquiries', enquiryId, {
      reply: replyText.trim(),
      status: 'Replied'
    });
    if (updated) {
      window.DB.addNotification(
        updated.userId,
        'Enquiry Replied',
        `An advisor replied to your enquiry: "${updated.subject}"`
      );
    }
    return updated;
  }
};
