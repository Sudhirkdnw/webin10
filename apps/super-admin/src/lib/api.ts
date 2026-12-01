export function getApiBaseUrl(): string {
  // 1. In browser: dynamically resolve api subdomain when hosted on a live domain (e.g. admin.webin10.in)
  if (typeof window !== 'undefined') {
    const { protocol, hostname } = window.location;
    const isLocal = hostname === 'localhost' || hostname === '127.0.0.1';
    const isIp = /^\d+\.\d+\.\d+\.\d+$/.test(hostname);

    if (!isLocal && !isIp) {
      const parts = hostname.split('.');
      if (parts.length >= 2) {
        const rootDomain = parts.slice(-2).join('.');
        const envUrl = process.env.NEXT_PUBLIC_API_URL || '';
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

export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {},
): Promise<{ success: boolean; data: T; error?: any }> {
  const API_BASE_URL = getApiBaseUrl();
  const token = typeof window !== 'undefined' ? localStorage.getItem('webin10_admin_token') : null;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const json = await res.json();

    if (!res.ok) {
      if (
        res.status === 401 &&
        typeof window !== 'undefined' &&
        !endpoint.includes('/login') &&
        !endpoint.includes('/forgot-password')
      ) {
        localStorage.removeItem('webin10_admin_token');
        localStorage.removeItem('webin10_admin_user');
        window.location.href = '/login';
      }
      return {
        success: false,
        data: null as any,
        error: json.error?.message || json.message || 'API request failed',
      };
    }

    return {
      success: true,
      data: json.data !== undefined ? json.data : json,
    };
  } catch (err: any) {
    return {
      success: false,
      data: null as any,
      error: err.message || 'Network connection error',
    };
  }
}
