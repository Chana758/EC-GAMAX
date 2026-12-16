// src/api/endpoint.js (storefront)
const ENDPOINTS = {
  // Auth
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    ME: '/auth/me',
    LOGOUT: '/auth/logout',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: (id, hash) => `/auth/verify-email/${id}/${hash}`,
    RESEND_VERIFICATION: '/auth/email/resend',
  },

  // Profile
  PROFILE: '/profile',
  CHANGE_PASSWORD: '/profile/password',

  // Categories
  CATEGORIES: '/categories',
  CATEGORY_DETAIL: (slug) => `/categories/${slug}`,

  // Products
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (slug) => `/products/${slug}`,

  // Brands
  BRANDS: '/brands',

  // Addresses
  ADDRESSES: '/addresses',
  ADDRESS: (id) => `/addresses/${id}`,

  // Favorites
  FAVORITES: '/favorites',
  FAVORITE: (productId) => `/favorites/${productId}`,

  // Orders
  ORDERS: '/orders',
  ORDER_QUOTE: '/orders/quote',
  ORDER_DETAIL: (orderNo) => `/orders/${orderNo}`,
  ORDER_CANCEL: (orderNo) => `/orders/${orderNo}/cancel`,
  ORDER_PAYMENT: (orderNo) => `/orders/${orderNo}/payment`, // "I've paid" (KHQR)
  ORDER_KHQR: (orderNo) => `/orders/${orderNo}/khqr`,             // Bakong QR with the amount
  ORDER_KHQR_CHECK: (orderNo) => `/orders/${orderNo}/khqr/check`, // paid yet?

  // Banners
  BANNERS: '/banners',

  // Site settings
  SETTINGS: '/settings',

  // Notifications (the bell) and the Telegram bot
  NOTIFICATIONS: '/notifications',
  NOTIFICATIONS_UNREAD: '/notifications/unread-count',
  NOTIFICATIONS_READ_ALL: '/notifications/read-all',
  NOTIFICATION_READ: (id) => `/notifications/${id}/read`,
  TELEGRAM: '/telegram',
  TELEGRAM_LINK: '/telegram/link',

  // Contact page form
  CONTACT: '/contact',
};

export default ENDPOINTS;
