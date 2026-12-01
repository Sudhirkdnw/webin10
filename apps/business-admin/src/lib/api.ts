export function getApiBaseUrl(): string {
  // 1. In browser: dynamically resolve api subdomain when hosted on a live domain (e.g. webin10.in, app.webin10.in)
  if (typeof window !== 'undefined') {
    const { protocol, hostname } = window.location;
    const isLocal = hostname === 'localhost' || hostname === '127.0.0.1';
    const isIp = /^\d+\.\d+\.\d+\.\d+$/.test(hostname);

    if (!isLocal && !isIp) {
      const parts = hostname.split('.');
      if (parts.length >= 2) {
        const rootDomain = parts.slice(-2).join('.');
        const envUrl = process.env.NEXT_PUBLIC_API_URL || '';
        // Prefer NEXT_PUBLIC_API_URL only if it matches the active domain; otherwise derive cleanly
        if (envUrl && envUrl.includes(rootDomain)) {
          return envUrl.replace(/\/+$/, '');
        }
        return `${protocol}//api.${rootDomain}/api/v1`;
      }
    }

    if (isIp) {
      return process.env.NEXT_PUBLIC_API_URL || `${protocol}//${hostname}:4000/api/v1`;
    }

    return 'http://localhost:4000/api/v1';
  }

  // 2. Server-side fallback
  return (
    process.env.API_INTERNAL_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://127.0.0.1:4000/api/v1'
  );
}

export function getSuperAdminUrl(): string {
  if (process.env.NEXT_PUBLIC_SUPER_ADMIN_URL) {
    return process.env.NEXT_PUBLIC_SUPER_ADMIN_URL;
  }

  if (typeof window !== 'undefined') {
    const { protocol, hostname, port } = window.location;
    if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
      const parts = hostname.split('.');
      if (parts.length >= 2) {
        const rootDomain = parts.slice(-2).join('.');
        return `${protocol}//admin.${rootDomain}`;
      }
    }
    // Local dev: super-admin typically runs on 3001
    return `${protocol}//${hostname}:3001`;
  }

  return 'http://localhost:3001';
}
