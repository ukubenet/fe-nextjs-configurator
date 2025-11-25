export declare const API_ENDPOINTS: {
    APP: string;
    APP_RUN: string;
    APP_DUPLICATE: string;
    ATTRIBUTE_TYPES: string;
    METADATA_LIST: (appName: string, entityType: string) => string;
    METADATA: (appName: string, entityType: string, entityName: string) => string;
    METADATA_ENTITY_GET: (appName: string, entityType: string, entityName: string) => string;
    METADATA_COPY: (appName: string, entityType: string, entityName: string) => string;
    METADATA_PUT: (appName: string, entityType: string) => string;
    DEPLOY: string;
    DEPLOYMENT_STATUS: (deploymentId: string) => string;
    CONFIGURATION: (configId: string) => string;
    CONFIGURATION_LIST: string;
    CLOSE_ENTITY: (appName: string, entityType: string, eventName: string, entityId: string) => string;
    REOPEN_ENTITY: (appName: string, entityType: string, eventName: string, entityId: string) => string;
};
export declare const fetchApi: (url: string, options?: RequestInit) => Promise<Response>;
export declare function getSingleColumn(url: string): Promise<any>;
