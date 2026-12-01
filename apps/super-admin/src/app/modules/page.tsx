'use client';

import { useState, useEffect, useMemo } from 'react';
import { AdminShell } from '@/components/admin-shell';
import { apiRequest } from '@/lib/api';
import {
  Layers,
  Power,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Search,
  Save,
  Lock,
  Sliders,
  Sparkles,
  Building2,
  Info,
  Boxes,
} from 'lucide-react';

interface PlatformModule {
  id: string;
  name: string;
  key: string;
  description: string | null;
  isActive: boolean;
  version?: string | null;
  category?: string | null;
  dependencies?: string[];
}

function resolveModuleGroup(mod: PlatformModule): 'core' | 'industry' | 'addon' {
  const raw = (mod.category || '').toLowerCase().trim();
  if (raw === 'core' || raw === 'industry' || raw === 'addon') return raw;
  const key = (mod.key || '').toLowerCase();
  if (/(whatsapp|automation|email|marketing|campaign|analytics|webhook)/.test(key)) {
    return 'addon';
  }
  if (/(crm|billing|staff|expense|report|dashboard|workforce)/.test(key)) {
    return 'core';
  }
  return 'industry';
}

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
}

interface CategoryMatrixItem {
  moduleId: string;
  moduleKey: string;
  name: string;
  description: string | null;
  isActive: boolean;
  dependencies: string[];
  isAvailable: boolean;
  isDefault: boolean;
  isMandatory: boolean;
}

export default function ModulesPage() {
  const [activeTab, setActiveTab] = useState<'matrix' | 'global'>('matrix');

  // Global Kill-Switch State
  const [modules, setModules] = useState<PlatformModule[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [impactModal, setImpactModal] = useState<{
    module: PlatformModule;
    affectedTenantsCount: number;
    targetStatus: boolean;
  } | null>(null);

  // Category Matrix State
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [matrixData, setMatrixData] = useState<CategoryMatrixItem[]>([]);
  const [matrixLoading, setMatrixLoading] = useState(false);
  const [savingMatrix, setSavingMatrix] = useState(false);
  const [matrixSearch, setMatrixSearch] = useState('');
  const [matrixFilter, setMatrixFilter] = useState<
    'all' | 'mandatory' | 'default' | 'available' | 'unavailable'
  >('all');
  const [dirty, setDirty] = useState(false);

  // Common UI State
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchGlobalModules();
    fetchCategories();
  }, []);

  useEffect(() => {
    if (selectedCategoryId) {
      fetchCategoryMatrix(selectedCategoryId);
    }
  }, [selectedCategoryId]);

  const fetchGlobalModules = async () => {
    try {
      setLoading(true);
      const res = await apiRequest<PlatformModule[]>('/super-admin/modules');
      if (res.success) {
        setModules(res.data || []);
      } else {
        setErrorMsg(res.error || 'Failed to load global modules');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg('Failed to load global modules');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await apiRequest<Category[]>('/super-admin/categories');
      if (res.success) {
        const cats = res.data || [];
        setCategories(cats);
        if (cats.length > 0 && !selectedCategoryId) {
          setSelectedCategoryId(cats[0].id);
        }
      }
    } catch (err: any) {
      console.error(err);
    }
  };

  const fetchCategoryMatrix = async (categoryId: string) => {
    try {
      setMatrixLoading(true);
      setDirty(false);
      const res = await apiRequest<{ category: Category; matrix: CategoryMatrixItem[] }>(
        `/super-admin/categories/${categoryId}/matrix`,
      );
      if (res.success && res.data) {
        setMatrixData(res.data.matrix || []);
      } else {
        setErrorMsg(res.error || 'Failed to load matrix for selected category');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg('Network error loading matrix');
    } finally {
      setMatrixLoading(false);
    }
  };

  const handleToggleAvailable = (moduleKey: string) => {
    setMatrixData((prev) =>
      prev.map((item) => {
        if (item.moduleKey === moduleKey) {
          const nextAvailable = !item.isAvailable;
          return {
            ...item,
            isAvailable: nextAvailable,
            isDefault: nextAvailable ? item.isDefault : false,
            isMandatory: nextAvailable ? item.isMandatory : false,
          };
        }
        return item;
      }),
    );
    setDirty(true);
  };

  const handleToggleDefault = (moduleKey: string) => {
    setMatrixData((prev) =>
      prev.map((item) => {
        if (item.moduleKey === moduleKey) {
          const nextDefault = !item.isDefault;
          return {
            ...item,
            isDefault: nextDefault,
            isAvailable: nextDefault ? true : item.isAvailable,
            isMandatory: nextDefault ? item.isMandatory : false,
          };
        }
        return item;
      }),
    );
    setDirty(true);
  };

  const handleToggleMandatory = (moduleKey: string) => {
    setMatrixData((prev) =>
      prev.map((item) => {
        if (item.moduleKey === moduleKey) {
          const nextMandatory = !item.isMandatory;
          return {
            ...item,
            isMandatory: nextMandatory,
            isAvailable: nextMandatory ? true : item.isAvailable,
            isDefault: nextMandatory ? true : item.isDefault,
          };
        }
        return item;
      }),
    );
    setDirty(true);
  };

  const handleSaveMatrix = async () => {
    if (!selectedCategoryId) return;
    try {
      setSavingMatrix(true);
      setErrorMsg(null);
      const res = await apiRequest(`/super-admin/categories/${selectedCategoryId}/matrix`, {
        method: 'PUT',
        body: JSON.stringify({
          configs: matrixData.map((m) => ({
            moduleId: m.moduleId,
            moduleKey: m.moduleKey,
            isAvailable: m.isAvailable,
            isDefault: m.isDefault,
            isMandatory: m.isMandatory,
          })),
        }),
      });

      if (res.success) {
        setDirty(false);
        const selCatName = categories.find((c) => c.id === selectedCategoryId)?.name || 'Category';
        setActionSuccess(`Category rules for "${selCatName}" saved successfully!`);
        setTimeout(() => setActionSuccess(null), 4000);
      } else {
        setErrorMsg(res.error || 'Failed to save category matrix');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Network error saving category matrix');
    } finally {
      setSavingMatrix(false);
    }
  };

  const handleToggleGlobalModule = async (mod: PlatformModule) => {
    try {
      setTogglingId(mod.id);
      setErrorMsg(null);

      if (mod.isActive) {
        const res = await apiRequest<{ activeTenantsCount: number }>(
          `/super-admin/modules/${mod.id}/impact`,
        );
        setImpactModal({
          module: mod,
          affectedTenantsCount: res.data?.activeTenantsCount || 0,
          targetStatus: false,
        });
        setTogglingId(null);
        return;
      }

      await executeGlobalStatusChange(mod.id, true);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to initiate status change');
      setTogglingId(null);
    }
  };

  const executeGlobalStatusChange = async (moduleId: string, newStatus: boolean) => {
    try {
      const res = await apiRequest(`/super-admin/modules/${moduleId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ isActive: newStatus }),
      });

      if (!res.success) {
        throw new Error(res.error || 'Failed to update module status');
      }

      setModules((prev) =>
        prev.map((m) => (m.id === moduleId ? { ...m, isActive: newStatus } : m)),
      );
      setActionSuccess(`Module ${newStatus ? 'Activated' : 'Force-Deactivated globally'}`);
      setTimeout(() => setActionSuccess(null), 3000);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setTogglingId(null);
      setImpactModal(null);
    }
  };

  const filteredMatrix = useMemo(() => {
    return matrixData.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(matrixSearch.toLowerCase()) ||
        item.moduleKey.toLowerCase().includes(matrixSearch.toLowerCase()) ||
        (item.description && item.description.toLowerCase().includes(matrixSearch.toLowerCase()));

      if (!matchesSearch) return false;

      if (matrixFilter === 'mandatory') return item.isMandatory;
      if (matrixFilter === 'default') return item.isDefault && !item.isMandatory;
      if (matrixFilter === 'available') return item.isAvailable;
      if (matrixFilter === 'unavailable') return !item.isAvailable;
      return true;
    });
  }, [matrixData, matrixSearch, matrixFilter]);

  const matrixStats = useMemo(() => {
    let mandatory = 0;
    let defaultOnly = 0;
    let optionalAvailable = 0;
    let unavailable = 0;

    matrixData.forEach((item) => {
      if (!item.isAvailable) {
        unavailable++;
      } else if (item.isMandatory) {
        mandatory++;
      } else if (item.isDefault) {
        defaultOnly++;
      } else {
        optionalAvailable++;
      }
    });

    return { mandatory, defaultOnly, optionalAvailable, unavailable, total: matrixData.length };
  }, [matrixData]);

  const selectedCategory = categories.find((c) => c.id === selectedCategoryId);
  const activeGlobalCount = modules.filter((m) => m.isActive).length;
  const filteredGlobalModules = modules.filter((m) =>
    filter === 'all' ? true : resolveModuleGroup(m) === filter,
  );

  return (
    <AdminShell>
      <div className="space-y-6">
        {/* Page Header & Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-sm shadow-indigo-600/20 shrink-0">
                <Boxes className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    Platform Modules Control
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                    Webin10 Engine
                  </span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  Configure vertical business category rules, defaults, and platform-wide emergency kill-switches.
                </p>
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl self-start lg:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('matrix')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'matrix'
                  ? 'bg-white dark:bg-indigo-600 text-indigo-700 dark:text-white shadow-sm border border-slate-200/80 dark:border-transparent'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sliders className="w-4 h-4 shrink-0" />
              <span>Category Matrix Editor</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('global')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'global'
                  ? 'bg-white dark:bg-indigo-600 text-indigo-700 dark:text-white shadow-sm border border-slate-200/80 dark:border-transparent'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Power className="w-4 h-4 shrink-0" />
              <span>Global Master Kill-Switch</span>
            </button>
          </div>
        </div>

        {/* Alerts */}
        {actionSuccess && (
          <div className="flex items-center gap-2.5 p-3.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-xl text-emerald-700 dark:text-emerald-300 text-sm font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{actionSuccess}</span>
          </div>
        )}
        {errorMsg && (
          <div className="flex items-center gap-2.5 p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 rounded-xl text-rose-700 dark:text-rose-300 text-sm font-medium">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 1: CATEGORY MATRIX EDITOR                                     */}
        {/* ================================================================= */}
        {activeTab === 'matrix' && (
          <div className="space-y-6">
            {/* Business Vertical Selector */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      Select Business Vertical / Category
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Choose a business category to customize which modules are mandatory, pre-enabled, or optional.
                    </p>
                  </div>
                </div>
                {dirty && (
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 px-3 py-1.5 rounded-full border border-amber-200 dark:border-amber-800 self-start sm:self-auto">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    <span>Unsaved changes in this vertical</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const isSelected = cat.id === selectedCategoryId;
                  return (
                    <button
                      type="button"
                      key={cat.id}
                      onClick={() => {
                        if (
                          dirty &&
                          !confirm('You have unsaved changes in this category. Discard and switch?')
                        ) {
                          return;
                        }
                        setSelectedCategoryId(cat.id);
                      }}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/25 ring-2 ring-indigo-500/20'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-md ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-200/70 dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {cat.slug}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stats Row */}
            {selectedCategory && (
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Mandatory (Locked)
                    </span>
                    <span className="w-7 h-7 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-2">
                    {matrixStats.mandatory}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Tenant cannot turn off
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Default Auto-ON
                    </span>
                    <span className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                      <Sparkles className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-2">
                    {matrixStats.defaultOnly}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Pre-activated on register
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Optional Available
                    </span>
                    <span className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-2">
                    {matrixStats.optionalAvailable}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Self-serve in Store
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Excluded / Hidden
                    </span>
                    <span className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center">
                      <XCircle className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-700 dark:text-slate-300 mt-2">
                    {matrixStats.unavailable}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Hidden from this vertical
                  </div>
                </div>

                <div className="col-span-2 sm:col-span-4 lg:col-span-1 bg-gradient-to-br from-indigo-50 via-white to-violet-50 dark:from-indigo-950/50 dark:via-slate-900 dark:to-slate-900 border border-indigo-200 dark:border-indigo-800/60 p-4 rounded-xl shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                      Total Catalogue
                    </div>
                    <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                      {matrixStats.total} Modules
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveMatrix}
                    disabled={savingMatrix || !dirty}
                    className={`mt-3 w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      dirty
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
                        : 'bg-white dark:bg-slate-800 text-slate-400 cursor-not-allowed border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{savingMatrix ? 'Saving...' : dirty ? 'Save Matrix Changes' : 'Saved'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Filter & Search Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="relative w-full lg:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="modules-search"
                  name="modules-search"
                  type="text"
                  placeholder="Search modules..."
                  value={matrixSearch}
                  onChange={(e) => setMatrixSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center gap-1.5 w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium mr-1">
                  Filter:
                </span>
                {(['all', 'mandatory', 'default', 'available', 'unavailable'] as const).map(
                  (tab) => (
                    <button
                      type="button"
                      key={tab}
                      onClick={() => setMatrixFilter(tab)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer whitespace-nowrap ${
                        matrixFilter === tab
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {tab}
                    </button>
                  ),
                )}
              </div>

              <button
                type="button"
                onClick={handleSaveMatrix}
                disabled={savingMatrix || !dirty}
                className={`w-full lg:w-auto px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  dirty
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed border border-slate-200 dark:border-slate-700'
                }`}
              >
                <Save className="w-4 h-4" />
                <span>{savingMatrix ? 'Saving Changes...' : 'Save Matrix Configuration'}</span>
              </button>
            </div>

            {/* Matrix Table */}
            {matrixLoading ? (
              <div className="h-64 flex flex-col items-center justify-center gap-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Loading category configuration...
                </p>
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <th className="py-3.5 px-5">Master Module</th>
                        <th className="py-3.5 px-4 text-center">Global State</th>
                        <th className="py-3.5 px-4 text-center">
                          <div className="flex flex-col items-center">
                            <span>Available</span>
                            <span className="text-[10px] text-slate-400 normal-case font-normal">
                              Offered to tenant
                            </span>
                          </div>
                        </th>
                        <th className="py-3.5 px-4 text-center">
                          <div className="flex flex-col items-center">
                            <span>Default Auto-ON</span>
                            <span className="text-[10px] text-slate-400 normal-case font-normal">
                              Enabled on signup
                            </span>
                          </div>
                        </th>
                        <th className="py-3.5 px-4 text-center">
                          <div className="flex flex-col items-center">
                            <span className="text-rose-600 dark:text-rose-400">
                              Mandatory Core
                            </span>
                            <span className="text-[10px] text-slate-400 normal-case font-normal">
                              Cannot disable
                            </span>
                          </div>
                        </th>
                        <th className="py-3.5 px-5 text-right">Resulting Rule</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-sm">
                      {filteredMatrix.map((m) => {
                        const isGloballyDisabled = !m.isActive;
                        return (
                          <tr
                            key={m.moduleId}
                            className={`hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors ${
                              !m.isAvailable ? 'opacity-65 bg-slate-50/40 dark:bg-slate-950/20' : ''
                            }`}
                          >
                            <td className="py-4 px-5">
                              <div className="font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
                                <span>{m.name}</span>
                                <code className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                                  {m.moduleKey}
                                </code>
                              </div>
                              {m.description && (
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                                  {m.description}
                                </p>
                              )}
                              {m.dependencies && m.dependencies.length > 0 && (
                                <div className="text-[11px] text-amber-700 dark:text-amber-400 mt-1 flex items-center gap-1 font-medium">
                                  <Info className="w-3 h-3 shrink-0" />
                                  <span>Depends on: {m.dependencies.join(', ')}</span>
                                </div>
                              )}
                            </td>

                            <td className="py-4 px-4 text-center">
                              {m.isActive ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                  <span>Active</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                                  <span>Kill-Switched</span>
                                </span>
                              )}
                            </td>

                            <td className="py-4 px-4 text-center">
                              <button
                                type="button"
                                aria-label={`Toggle Available for ${m.name}`}
                                onClick={() => handleToggleAvailable(m.moduleKey)}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer focus:outline-none ${
                                  m.isAvailable
                                    ? 'bg-emerald-600'
                                    : 'bg-slate-300 dark:bg-slate-700'
                                }`}
                              >
                                <span
                                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                                    m.isAvailable ? 'translate-x-6' : 'translate-x-1'
                                  }`}
                                />
                              </button>
                            </td>

                            <td className="py-4 px-4 text-center">
                              <button
                                type="button"
                                aria-label={`Toggle Default Auto-ON for ${m.name}`}
                                disabled={!m.isAvailable}
                                onClick={() => handleToggleDefault(m.moduleKey)}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                                  !m.isAvailable
                                    ? 'bg-slate-200 dark:bg-slate-800 opacity-50 cursor-not-allowed'
                                    : m.isDefault
                                      ? 'bg-indigo-600 cursor-pointer'
                                      : 'bg-slate-300 dark:bg-slate-700 cursor-pointer'
                                }`}
                              >
                                <span
                                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                                    m.isDefault ? 'translate-x-6' : 'translate-x-1'
                                  }`}
                                />
                              </button>
                            </td>

                            <td className="py-4 px-4 text-center">
                              <button
                                type="button"
                                aria-label={`Toggle Mandatory for ${m.name}`}
                                disabled={!m.isAvailable}
                                onClick={() => handleToggleMandatory(m.moduleKey)}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                                  !m.isAvailable
                                    ? 'bg-slate-200 dark:bg-slate-800 opacity-50 cursor-not-allowed'
                                    : m.isMandatory
                                      ? 'bg-rose-600 cursor-pointer'
                                      : 'bg-slate-300 dark:bg-slate-700 cursor-pointer'
                                }`}
                              >
                                <span
                                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                                    m.isMandatory ? 'translate-x-6' : 'translate-x-1'
                                  }`}
                                />
                              </button>
                            </td>

                            <td className="py-4 px-5 text-right whitespace-nowrap">
                              {isGloballyDisabled ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                                  <XCircle className="w-3.5 h-3.5" />
                                  <span>Blocked (Platform Off)</span>
                                </span>
                              ) : !m.isAvailable ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                                  <span>Excluded from {selectedCategory?.name || 'Category'}</span>
                                </span>
                              ) : m.isMandatory ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                                  <Lock className="w-3 h-3" />
                                  <span>Mandatory Core</span>
                                </span>
                              ) : m.isDefault ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                                  <Sparkles className="w-3 h-3" />
                                  <span>Default Auto-ON</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                                  <CheckCircle2 className="w-3 h-3" />
                                  <span>Optional Available</span>
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                      {filteredMatrix.length === 0 && (
                        <tr>
                          <td
                            colSpan={6}
                            className="py-12 text-center text-sm text-slate-500 dark:text-slate-400"
                          >
                            No modules match your current search or filter.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: GLOBAL MASTER KILL-SWITCH                                  */}
        {/* ================================================================= */}
        {activeTab === 'global' && (
          <div className="space-y-6">
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-2xl p-4 text-sm text-amber-800 dark:text-amber-300 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
              <div>
                <p className="font-bold text-amber-900 dark:text-amber-200">
                  Global Master Kill-Switch Precedence Warning
                </p>
                <p className="text-xs text-amber-700 dark:text-amber-300/90 mt-1 leading-relaxed">
                  Disabling a module here instantly disables it platform-wide across all tenants and categories. Even if a module is marked &quot;Mandatory&quot; in a category, the global kill-switch overrides and deactivates it immediately.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'core', 'industry', 'addon'] as const).map((tab) => (
                  <button
                    type="button"
                    key={tab}
                    onClick={() => setFilter(tab)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                      filter === tab
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    {tab === 'all' ? `All Master Modules (${modules.length})` : `${tab} Modules`}
                  </button>
                ))}
              </div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">
                  {activeGlobalCount}
                </span>{' '}
                / {modules.length} Operational
              </div>
            </div>

            {loading ? (
              <div className="h-64 flex flex-col items-center justify-center gap-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Loading master modules catalogue...
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredGlobalModules.map((mod) => {
                  const isToggling = togglingId === mod.id;

                  return (
                    <div
                      key={mod.id}
                      className={`p-5 rounded-2xl border shadow-xs transition-all flex flex-col justify-between ${
                        mod.isActive
                          ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-slate-700 hover:shadow-md'
                          : 'bg-rose-50/30 dark:bg-slate-950/60 border-rose-200 dark:border-rose-900/50 opacity-85'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                                {mod.name}
                              </h3>
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                                v{mod.version || '1.0'}
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                              {mod.key}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleToggleGlobalModule(mod)}
                            disabled={isToggling}
                            className={`p-2.5 rounded-xl transition-all cursor-pointer border shrink-0 ${
                              mod.isActive
                                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 hover:text-rose-600 border-emerald-200 dark:border-emerald-800'
                                : 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 hover:text-emerald-600 border-rose-200 dark:border-rose-800'
                            }`}
                            title={mod.isActive ? 'Turn Off Module' : 'Turn On Module'}
                          >
                            <Power className={`w-4 h-4 ${isToggling ? 'animate-spin' : ''}`} />
                          </button>
                        </div>

                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 line-clamp-2 leading-relaxed">
                          {mod.description ||
                            'Core business capability module for Webin10 multi-tenant OS.'}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                        <span className="capitalize px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 font-semibold text-slate-600 dark:text-slate-300">
                          {resolveModuleGroup(mod)}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              mod.isActive ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                          />
                          <span
                            className={`font-semibold ${
                              mod.isActive
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {mod.isActive ? 'Operational' : 'Disabled'}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Global Impact Confirmation Modal */}
        {impactModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center gap-3 text-rose-600 dark:text-rose-400">
                <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Emergency Kill-Switch
                </h3>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300">
                Are you sure you want to deactivate{' '}
                <strong className="text-slate-900 dark:text-white">
                  {impactModal.module.name}
                </strong>{' '}
                platform-wide?
              </p>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Active Business Tenants Affected:</span>
                  <span className="font-bold text-rose-600 dark:text-rose-400">
                    {impactModal.affectedTenantsCount} tenants
                  </span>
                </div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Tenant UI Impact:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Hidden from sidebar &amp; App Store
                  </span>
                </div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Backend APIs:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Returns 403 Module Disabled
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setImpactModal(null)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => executeGlobalStatusChange(impactModal.module.id, false)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-colors shadow-sm cursor-pointer"
                >
                  Deactivate Platform-Wide
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
