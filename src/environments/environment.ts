export const environment = {
  production: false,
  // <-- change this to match your backend controller mapping.
  // Example backend mappings I used in earlier replies:
  // - /api/feedbacks
  // - /api/feedback
  // If your CustController has @RequestMapping("/api/feedbacks"), use that.
  apiUrl: '/api/feedbacks'
};