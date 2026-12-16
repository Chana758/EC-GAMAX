// Portfolio demo (VITE_DEMO=true): a bar that says so, shared logins on the login page, and
// patience while the free API server wakes up. Everything here is off on a real shop.
export const DEMO = import.meta.env.VITE_DEMO === "true";

// Same as the API's config/shop.php "demo". Public on purpose.
export const DEMO_PASSWORD = import.meta.env.VITE_DEMO_PASSWORD || "Demo12345";
export const DEMO_ACCOUNTS = [
  { label: "Try as customer", email: "customer@gammax.demo" },
  { label: "Try as staff (admin panel)", email: "staff@gammax.demo" },
];
