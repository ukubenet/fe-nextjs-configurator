"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchApi = exports.API_ENDPOINTS = void 0;
exports.getSingleColumn = getSingleColumn;
const API_BASE_URL = process.env.API_URL || "http://localhost:4000";
exports.API_ENDPOINTS = {
    APP: `${API_BASE_URL}/v1/api/app`,
    APP_RUN: `${API_BASE_URL}/v1/api/app/run/`,
    APP_DUPLICATE: `${API_BASE_URL}/v1/api/app/duplicate/`,
    ATTRIBUTE_TYPES: `${API_BASE_URL}/v1/attribute-types`,
    METADATA_LIST: (appName, entityType) => `${API_BASE_URL}/v1/metadata/api/list/${appName}/${entityType}`,
    METADATA: (appName, entityType, entityName) => `${API_BASE_URL}/v1/metadata/api/${appName}/${entityType}/${entityName}`,
    METADATA_ENTITY_GET: (appName, entityType, entityName) => `${API_BASE_URL}/v1/metadata/api/get/${appName}/${entityType}/${entityName}`,
    METADATA_COPY: (appName, entityType, entityName) => `${API_BASE_URL}/v1/metadata/api/copy/${appName}/${entityType}/${entityName}`,
    METADATA_PUT: (appName, entityType) => `${API_BASE_URL}/v1/metadata/api/${appName}/${entityType}`,
    // Deployment endpoints
    DEPLOY: `${API_BASE_URL}/v1/api/deploy`,
    DEPLOYMENT_STATUS: (deploymentId) => `${API_BASE_URL}/v1/api/deploy/status/${deploymentId}`,
    // Configuration endpoints
    CONFIGURATION: (configId) => `${API_BASE_URL}/v1/api/configuration/${configId}`,
    CONFIGURATION_LIST: `${API_BASE_URL}/v1/api/configuration`,
    // Todo: Update to have real endpoints for CLOSE_ENTITY and REOPEN_ENTITY
    CLOSE_ENTITY: (appName, entityType, eventName, entityId) => `/api/apps/${appName}/${entityType}/${eventName}/${entityId}/close`,
    REOPEN_ENTITY: (appName, entityType, eventName, entityId) => `/api/apps/${appName}/${entityType}/${eventName}/${entityId}/reopen`,
};
const fetchApi = async (url, options = {}) => {
    const response = await fetch(url, {
        ...options,
        headers: {
            ...options.headers,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    });
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response;
};
exports.fetchApi = fetchApi;
async function getSingleColumn(url) {
    const response = await (0, exports.fetchApi)(url);
    if (!response) {
        return [];
    }
    let dataRows = await response?.json();
    if (!Array.isArray(dataRows)) {
        console.log("dataRows must be an array of objects.");
    }
    dataRows = dataRows.map((row) => {
        const newRow = { id: row };
        return newRow;
    });
    return dataRows;
}
