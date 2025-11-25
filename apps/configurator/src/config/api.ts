import { toast } from "react-toastify";

// Re-export API configuration from shared package
export { API_ENDPOINTS, fetchApi, getSingleColumn } from '@ukube/shared';

// Additional configurator-specific API endpoints can be added here
const API_BASE_URL = process.env.API_URL || "http://localhost:4000";

export const CONFIGURATOR_ENDPOINTS = {
  // Add configurator-specific endpoints here if needed
};
