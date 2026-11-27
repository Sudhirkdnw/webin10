'use client';

import { useState, useEffect, useCallback } from 'react';
import { getSuperAdminUrl, getApiBaseUrl } from './api';

const STORAGE_KEY_TENANT_ID = 'webin10_active_tenant_id';
const STORAGE_KEY_TENANT_NAME = 'webin10_active_tenant_name';
const STORAGE_KEY_IS_SUPPORT_MODE = 'webin10_is_support_mode';

export interface ActiveTenantInfo {
  tenantId: string;
  tenantName: string;
  logoUrl?: string;
  isImpersonating: boolean;
  isReady: boolean;
  exitImpersonation: () => void;
  updateLogo: (newLogo: string) => void;
}

export function useActiveTenant(): ActiveTenantInfo {
  const [tenantId, setTenantId] = useState<string>('');
  const [tenantName, setTenantName] = useState<string>('');
  const [logoUrl, setLogoUrl] = useState<string>('');
  const [isImpersonating, setIsImpersonating] = useState<boolean>(false);
  const [isReady, setIsReady] = useState<boolean>(false);

  const updateLogo = useCallback((newLogo: string) => {
    setLogoUrl(newLogo);
    if (typeof window !== 'undefined') {
      localStorage.setItem('webin10_active_tenant_logo', newLogo);
      window.dispatchEvent(new CustomEvent('webin10_tenant_logo_updated', { detail: { logoUrl: newLogo } }));
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleLogoUpdate = (e: any) => {
      const newLogo = e.detail?.logoUrl !== undefined ? e.detail.logoUrl : (localStorage.getItem('webin10_active_tenant_logo') || '');
      setLogoUrl(newLogo);
    };

    window.addEventListener('webin10_tenant_logo_updated', handleLogoUpdate);
    window.addEventListener('storage', handleLogoUpdate);

    return () => {
      window.removeEventListener('webin10_tenant_logo_updated', handleLogoUpdate);
      window.removeEventListener('storage', handleLogoUpdate);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const params = new URLSearchParams(window.location.search);
      const urlTenantId = params.get('impersonate_tenant');
      const urlTenantName = params.get('impersonate_name');

      let targetId = '';
      let targetName = '';
      let isSupport = false;

      if (urlTenantId) {
        // Super Admin entered Support / Impersonation Mode
        targetId = urlTenantId;
        targetName = urlTenantName ? decodeURIComponent(urlTenantName) : 'Business Workspace';
        isSupport = true;

        localStorage.setItem(STORAGE_KEY_TENANT_ID, targetId);
        localStorage.setItem(STORAGE_KEY_TENANT_NAME, targetName);
        localStorage.setItem(STORAGE_KEY_IS_SUPPORT_MODE, 'true');

        // Clean up URL query parameters without triggering a re-render/reload
        params.delete('impersonate_tenant');
        params.delete('impersonate_name');
        const remainingQuery = params.toString();
        const newUrl = window.location.pathname + (remainingQuery ? `?${remainingQuery}` : '') + window.location.hash;
        window.history.replaceState({}, document.title, newUrl);
      } else {
        targetId =
          localStorage.getItem(STORAGE_KEY_TENANT_ID) ||
          localStorage.getItem('webin10_impersonate_tenant_id') || '';
        targetName =
          localStorage.getItem(STORAGE_KEY_TENANT_NAME) ||
          localStorage.getItem('webin10_impersonate_tenant_name') || '';
        isSupport = localStorage.getItem(STORAGE_KEY_IS_SUPPORT_MODE) === 'true';
      }

      const storedLogo = localStorage.getItem('webin10_active_tenant_logo') || '';
      if (storedLogo) {
        setLogoUrl(storedLogo);
      }

      if (targetId) {
        setTenantId(targetId);
        if (targetName) setTenantName(targetName);
        setIsImpersonating(isSupport);

        // Fetch live profile to sync name & logo from DB
        const API_BASE = getApiBaseUrl();
        fetch(`${API_BASE}/tenants/${targetId}/profile`)
          .then((r) => r.json())
          .then((res) => {
            if (res.success && res.data) {
              setTenantId(targetId);
              setTenantName(res.data.name || targetName || 'Business Workspace');
              if (res.data.name) {
                localStorage.setItem(STORAGE_KEY_TENANT_NAME, res.data.name);
              }
              if (res.data.logoUrl) {
                setLogoUrl(res.data.logoUrl);
                localStorage.setItem('webin10_active_tenant_logo', res.data.logoUrl);
              } else if (res.data.logoUrl === '' || res.data.logoUrl === null) {
                setLogoUrl('');
                localStorage.removeItem('webin10_active_tenant_logo');
              }
            } else {
              console.warn(`Tenant '${targetId}' not found in database. Clearing stale storage.`);
              localStorage.removeItem(STORAGE_KEY_TENANT_ID);
              localStorage.removeItem(STORAGE_KEY_TENANT_NAME);
              localStorage.removeItem(STORAGE_KEY_IS_SUPPORT_MODE);
              localStorage.removeItem('webin10_impersonate_tenant_id');
              localStorage.removeItem('webin10_impersonate_tenant_name');
              localStorage.removeItem('webin10_active_tenant_logo');
              setTenantId('');
              setTenantName('');
              setLogoUrl('');
              setIsImpersonating(false);
            }
          })
          .catch(() => {
            // Keep cached values on network fail
          })
          .finally(() => {
            setIsReady(true);
          });
      } else {
        setTenantId('');
        setTenantName('');
        setLogoUrl('');
        setIsImpersonating(false);
        setIsReady(true);
      }
    } catch (err) {
      console.warn('Failed to parse active tenant from URL/storage:', err);
      setIsReady(true);
    }
  }, []);

  const exitImpersonation = useCallback(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.removeItem(STORAGE_KEY_TENANT_ID);
      localStorage.removeItem(STORAGE_KEY_TENANT_NAME);
      localStorage.removeItem(STORAGE_KEY_IS_SUPPORT_MODE);
      localStorage.removeItem('webin10_impersonate_tenant_id');
      localStorage.removeItem('webin10_impersonate_tenant_name');
    } catch (e) {
      // ignore storage access errors
    }
    const adminUrl = getSuperAdminUrl();
    window.location.href = `${adminUrl}/tenants`;
  }, []);

  return {
    tenantId,
    tenantName,
    logoUrl,
    isImpersonating,
    isReady,
    exitImpersonation,
    updateLogo,
  };
}
