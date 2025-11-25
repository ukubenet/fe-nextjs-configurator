export interface App {
    AppName: string;
    Catalogs: string[];
    Events: string[];
}
export interface CatalogItem {
    entityName: string;
    entityType: number;
    identifier: string;
    attributes: Record<string, string>;
    transactions: null;
}
export interface EventItem {
    entityName: string;
    entityType: number;
    identifier: string;
    isClosed: boolean;
    attributes: Record<string, string>;
    transactions: null;
}
export interface Metadata {
    entityName: string;
    attributes: [string, any][];
    processor: string;
}
export type EditMode = 'edit' | 'add';
export interface Configuration {
    id: string;
    name: string;
    version: string;
    appName: string;
    components: ComponentConfig[];
    routes: RouteConfig[];
    createdAt?: Date;
    updatedAt?: Date;
}
export interface ComponentConfig {
    id: string;
    type: 'catalog' | 'event' | 'form' | 'table' | 'custom';
    name: string;
    props: Record<string, any>;
    layout?: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
}
export interface RouteConfig {
    path: string;
    component: string;
    title: string;
    protected?: boolean;
}
export interface DeploymentInfo {
    configId: string;
    url: string;
    status: 'deploying' | 'deployed' | 'failed';
    createdAt: Date;
}
