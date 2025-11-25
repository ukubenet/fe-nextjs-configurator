import { Configuration, DeploymentInfo } from '../types';

export class ConfigurationClient {
  async saveConfiguration(config: Configuration): Promise<Configuration> {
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

  async getConfiguration(id: string): Promise<Configuration> {
    const response = await fetch(`/api/configuration/${id}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch configuration');
    }

    return response.json();
  }

  async listConfigurations(): Promise<Configuration[]> {
    const response = await fetch('/api/configuration');
    
    if (!response.ok) {
      throw new Error('Failed to fetch configurations');
    }

    return response.json();
  }

  async deleteConfiguration(id: string): Promise<void> {
    const response = await fetch(`/api/configuration/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete configuration');
    }
  }
}

export class DeploymentClient {
  async deployConfiguration(configId: string): Promise<DeploymentInfo> {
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

  async getDeploymentStatus(deploymentId: string): Promise<DeploymentInfo> {
    const response = await fetch(`/api/deploy/status/${deploymentId}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch deployment status');
    }

    return response.json();
  }

  async pollDeploymentStatus(deploymentId: string): Promise<DeploymentInfo> {
    return new Promise((resolve, reject) => {
      const poll = async () => {
        try {
          const deployment = await this.getDeploymentStatus(deploymentId);
          
          if (deployment.status === 'deployed' || deployment.status === 'failed') {
            resolve(deployment);
          } else {
            setTimeout(poll, 2000); // Poll every 2 seconds
          }
        } catch (error) {
          reject(error);
        }
      };
      
      poll();
    });
  }
}