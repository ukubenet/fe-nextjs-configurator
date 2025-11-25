'use client';

import { useEffect, useState } from 'react';
import { Configuration } from '@ukube/shared';

export default function ExecutorPage() {
  const [config, setConfig] = useState<Configuration | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Get configuration from URL params or environment
    const urlParams = new URLSearchParams(window.location.search);
    const configId = urlParams.get('config') || process.env.NEXT_PUBLIC_CONFIG_ID;
    
    if (configId) {
      loadConfiguration(configId);
    } else {
      setError('No configuration ID provided');
      setLoading(false);
    }
  }, []);

  const loadConfiguration = async (configId: string) => {
    try {
      // This will be replaced with actual API call
      const mockConfig: Configuration = {
        id: configId,
        name: 'Sample Configuration',
        version: '1.0.0',
        appName: 'SampleApp',
        components: [
          {
            id: '1',
            type: 'catalog',
            name: 'Sample Catalog',
            props: {
              title: 'Sample Catalog',
              description: 'This is a sample catalog component'
            }
          }
        ],
        routes: [
          {
            path: '/',
            component: 'home',
            title: 'Home'
          }
        ]
      };
      
      setConfig(mockConfig);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load configuration');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex">
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Error</h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="text-sm font-medium text-yellow-800">No Configuration</h3>
        <p className="mt-2 text-sm text-yellow-700">
          No configuration found to execute.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Executing: {config.name}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-sm font-medium text-gray-500">Configuration ID</p>
            <p className="mt-1 text-sm text-gray-900">{config.id}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Version</p>
            <p className="mt-1 text-sm text-gray-900">{config.version}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">App Name</p>
            <p className="mt-1 text-sm text-gray-900">{config.appName}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Components</p>
            <p className="mt-1 text-sm text-gray-900">{config.components.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Components</h2>
        <div className="grid gap-4">
          {config.components.map((component) => (
            <div
              key={component.id}
              className="border border-gray-200 rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-900">
                  {component.name}
                </h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {component.type}
                </span>
              </div>
              <div className="text-sm text-gray-600">
                {JSON.stringify(component.props, null, 2)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-sm font-medium text-blue-800">Development Mode</h3>
        <p className="mt-2 text-sm text-blue-700">
          This is the executor application running in development mode. 
          In production, this would dynamically render components based on the configuration.
        </p>
      </div>
    </div>
  );
}