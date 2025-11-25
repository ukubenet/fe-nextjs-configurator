import { Configuration, DeploymentInfo } from '../types';
export declare class ConfigurationClient {
    saveConfiguration(config: Configuration): Promise<Configuration>;
    getConfiguration(id: string): Promise<Configuration>;
    listConfigurations(): Promise<Configuration[]>;
    deleteConfiguration(id: string): Promise<void>;
}
export declare class DeploymentClient {
    deployConfiguration(configId: string): Promise<DeploymentInfo>;
    getDeploymentStatus(deploymentId: string): Promise<DeploymentInfo>;
    pollDeploymentStatus(deploymentId: string): Promise<DeploymentInfo>;
}
