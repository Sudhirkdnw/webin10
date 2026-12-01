module.exports = {
  apps: [
    {
      name: 'webin10-backend',
      cwd: './apps/backend',
      script: 'dist/src/main.js',
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 4000,
      },
    },
    {
      name: 'webin10-super-admin',
      cwd: './apps/super-admin',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3001',
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      watch: false,
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
        API_INTERNAL_URL: 'http://127.0.0.1:4000/api/v1',
      },
    },
    {
      name: 'webin10-business-admin',
      cwd: './apps/business-admin',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3002',
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      watch: false,
      env: {
        NODE_ENV: 'production',
        PORT: 3002,
        API_INTERNAL_URL: 'http://127.0.0.1:4000/api/v1',
      },
    },
  ],
};
