// The customer can open an invoice only after the shop has accepted the order:
//  - KHQR: once it was paid (also after a later refund)
//  - Cash on delivery: once the confirmation call is done (confirmed or later)
// Cancelled orders never show one.
export const canViewInvoice = (order) => {
  if (!order || order.status === "cancelled") return false;
  if (order.paidAt || ["paid", "overpaid"].includes(order.paymentStatus)) return true;
  return (
    order.paymentMethod === "cod" &&
    ["confirmed", "processing", "shipped", "delivered"].includes(order.status)
  );
};