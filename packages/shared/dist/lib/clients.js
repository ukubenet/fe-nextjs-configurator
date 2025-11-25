"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeploymentClient = exports.ConfigurationClient = void 0;
class ConfigurationClient {
    async saveConfiguration(config) {
        const response = await fetch('/api/configuration', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(config),
        });
        if (!response.ok) {
            throw new Error('Failed to save configuration');
        }
        return response.json();
    }
    async getConfiguration(id) {
        const response = await fetch(`/api/configuration/${id}`);
        if (!response.ok) {
            throw new Error('Failed to fetch configuration');
        }
        return response.json();
    }
    async listConfigurations() {
        const response = await fetch('/api/configuration');
        if (!response.ok) {
            throw new Error('Failed to fetch configurations');
        }
        return response.json();
    }
    async deleteConfiguration(id) {
        const response = await fetch(`/api/configuration/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Failed to delete configuration');
        }
    }
}
exports.ConfigurationClient = ConfigurationClient;
class DeploymentClient {
    async deployConfiguration(configId) {
        const response = await fetch('/api/deploy', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ configId }),
        });
        if (!response.ok) {
            throw new Error('Failed to deploy configuration');
        }
        return response.json();
    }
    async getDeploymentStatus(deploymentId) {
        const response = await fetch(`/api/deploy/status/${deploymentId}`);
        if (!response.ok) {
            throw new Error('Failed to fetch deployment status');
        }
        return response.json();
    }
    async pollDeploymentStatus(deploymentId) {
        return new Promise((resolve, reject) => {
            const poll = async () => {
                try {
                    const deployment = await this.getDeploymentStatus(deploymentId);
                    if (deployment.status === 'deployed' || deployment.status === 'failed') {
                        resolve(deployment);
                    }
                    else {
                        setTimeout(poll, 2000); // Poll every 2 seconds
                    }
                }
                catch (error) {
                    reject(error);
                }
            };
            poll();
        });
    }
}
exports.DeploymentClient = DeploymentClient;
