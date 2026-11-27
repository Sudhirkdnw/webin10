'use client';

import React, { useState, useEffect } from 'react';
import { BusinessShell } from '@/components/business-shell';
import {
  DollarSign,
  TrendingDown,
  Plus,
  Search,
  Calendar,
  CreditCard,
  FileSpreadsheet,
  X,
  PieChart,
  Trash2,
  Loader2,
  RefreshCw,
  AlertCircle,
  Tag,
  Receipt,
} from 'lucide-react';
import { useActiveTenant } from '@/lib/tenant';
import { getApiBaseUrl } from '@/lib/api';

interface ExpenseItem {
  id: string;
  title: string;
  category: string;
  amount: number;
  paidVia: string;
  date: string;
  vendor?: string | null;
  status: string;
  notes?: string | null;
}

interface ExpenseStats {
  totalExpense: number;
  count: number;
  topCategory: string;
  topCategoryAmount: number;
  byCategory: Record<string, number>;
}

const CATEGORY_OPTIONS = [
  'Utilities',
  'Rent',
  'Maintenance',
  'Staff Welfare',
  'Marketing',
  'Stationery & Supplies',
  'Miscellaneous',
];

const PAYMENT_METHODS = [
  'UPI / GPay / Paytm',
  'Bank Transfer (IMPS / NEFT)',
  'Cash (Petty Cash)',
  'Corporate Debit / Credit Card',
];

export default function ExpensesPage() {
  const { tenantId, tenantName } = useActiveTenant();
  const API_BASE = getApiBaseUrl();

  const [expenses, setExpenses] = useState<ExpenseItem[]>([]);
  const [stats, setStats] = useState<ExpenseStats>({
    totalExpense: 0,
    count: 0,
    topCategory: 'None',
    topCategoryAmount: 0,
    byCategory: {},
  });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const [newExp, setNewExp] = useState({
    title: '',
    category: 'Utilities',
    amount: '',
    paidVia: 'UPI / GPay / Paytm',
    vendor: '',
    notes: '',
  });

  const loadExpenses = async () => {
    if (!tenantId) return;
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery.trim()) params.append('search', searchQuery.trim());
      if (categoryFilter !== 'ALL') params.append('category', categoryFilter);

      const res = await fetch(`${API_BASE}/tenants/${tenantId}/expenses?${params.toString()}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setExpenses(data.expenses || []);
      setStats(
        data.stats || {
          totalExpense: 0,
          count: 0,
          topCategory: 'None',
          topCategoryAmount: 0,
          byCategory: {},
        }
      );
    } catch (err: any) {
      console.error('Failed to load expenses', err);
      setNotice('Could not connect to expenses backend service.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, [tenantId, categoryFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadExpenses();
  };

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExp.title.trim() || !newExp.amount) return;
    setIsSubmitting(true);
    setNotice(null);

    try {
      const res = await fetch(`${API_BASE}/tenants/${tenantId}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newExp.title.trim(),
          category: newExp.category,
          amount: parseFloat(newExp.amount) || 0,
          paidVia: newExp.paidVia,
          vendor: newExp.vendor.trim() || undefined,
          notes: newExp.notes.trim() || undefined,
        }),
      });

      if (!res.ok) throw new Error(`Failed to create: HTTP ${res.status}`);

      setNotice('New expense voucher recorded successfully!');
      setIsAddModalOpen(false);
      setNewExp({
        title: '',
        category: 'Utilities',
        amount: '',
        paidVia: 'UPI / GPay / Paytm',
        vendor: '',
        notes: '',
      });
      await loadExpenses();
    } catch (err: any) {
      console.error('Error adding expense:', err);
      setNotice(err.message || 'Failed to record expense. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteExpense = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete expense "${title}"?`)) return;

    try {
      const res = await fetch(`${API_BASE}/tenants/${tenantId}/expenses/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error(`Delete failed: HTTP ${res.status}`);
      setNotice(`Expense "${title}" deleted.`);
      await loadExpenses();
    } catch (err: any) {
      console.error('Error deleting expense:', err);
      setNotice(err.message || 'Failed to delete expense.');
    }
  };

  return (
    <BusinessShell>
      <div className="space-y-6">
        {/* Top Header Card */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-rose-50 text-rose-600 rounded-xl border border-rose-100 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">Expenses & Petty Cashbook</h1>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 rounded-full uppercase tracking-wider">
                  Live DB
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Track operational costs, rent, utilities, staff chai/snacks, and monthly P&L for {tenantName}.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => loadExpenses()}
              disabled={loading}
              title="Refresh ledger"
              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-sm shadow-rose-600/20 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Record New Expense</span>
            </button>
          </div>
        </div>

        {/* Notice Banner */}
        {notice && (
          <div className="flex items-center justify-between gap-2 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{notice}</span>
            </div>
            <button onClick={() => setNotice(null)} className="text-rose-600 hover:text-rose-800 font-bold">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between mb-1">
              <div className="text-xs font-medium text-slate-500">Total Recorded Expenses</div>
              <span className="p-1.5 rounded-lg bg-rose-50 text-rose-600">
                <Receipt className="w-4 h-4" />
              </span>
            </div>
            <div className="text-2xl font-black text-rose-600 tracking-tight">
              ₹{stats.totalExpense.toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              From {stats.count} recorded {stats.count === 1 ? 'voucher' : 'vouchers'}
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between mb-1">
              <div className="text-xs font-medium text-slate-500">Highest Spend Category</div>
              <span className="p-1.5 rounded-lg bg-amber-50 text-amber-600">
                <PieChart className="w-4 h-4" />
              </span>
            </div>
            <div className="text-2xl font-black text-slate-900 tracking-tight truncate">
              {stats.topCategory}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              ₹{stats.topCategoryAmount.toLocaleString()} total outlay
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between mb-1">
              <div className="text-xs font-medium text-slate-500">Active Tenant Ledger</div>
              <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600">
                <TrendingDown className="w-4 h-4" />
              </span>
            </div>
            <div className="text-2xl font-black text-emerald-600 tracking-tight">100% Tax P&L</div>
            <div className="text-[11px] text-emerald-600 mt-1">Persistent database sync enabled</div>
          </div>
        </div>

        {/* Ledger Table Container */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          {/* Filters Bar */}
          <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50/50">
            <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search expense title, vendor, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20"
              />
            </form>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
              <span className="text-[11px] text-slate-400 font-medium mr-1 flex items-center gap-1">
                <Tag className="w-3 h-3" /> Filter:
              </span>
              {['ALL', 'Utilities', 'Rent', 'Maintenance', 'Staff Welfare'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    categoryFilter === cat
                      ? 'bg-rose-600 text-white shadow-xs font-semibold'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat === 'ALL' ? 'All Categories' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* List Content */}
          {loading ? (
            <div className="p-12 flex flex-col items-center justify-center gap-3 text-slate-400">
              <Loader2 className="w-6 h-6 animate-spin text-rose-600" />
              <span className="text-xs">Fetching expenses ledger from database...</span>
            </div>
          ) : expenses.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <DollarSign className="w-10 h-10 mx-auto mb-2 text-slate-300" />
              <p className="text-sm font-semibold text-slate-600">No expenses recorded</p>
              <p className="text-xs text-slate-400 mt-0.5">
                {searchQuery || categoryFilter !== 'ALL'
                  ? 'Try clearing your search query or filters.'
                  : 'Start tracking your business petty cash and operating expenses.'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {expenses.map((exp) => (
                <div
                  key={exp.id}
                  className="p-5 hover:bg-slate-50/80 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm truncate">{exp.title}</span>
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-700 font-semibold rounded text-[10px] shrink-0">
                        {exp.category}
                      </span>
                      {exp.vendor && (
                        <span className="text-[11px] text-slate-400 truncate">
                          • Vendor: {exp.vendor}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 flex items-center gap-2.5">
                      <span className="flex items-center gap-1 text-slate-600">
                        <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                        {exp.paidVia}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {exp.date}
                      </span>
                      {exp.notes && (
                        <>
                          <span>•</span>
                          <span className="italic text-slate-400 text-[11px] truncate max-w-xs">
                            "{exp.notes}"
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 justify-between md:justify-end">
                    <div className="text-right">
                      <div className="text-base font-extrabold text-rose-600 tracking-tight">
                        - ₹{exp.amount.toLocaleString()}
                      </div>
                      <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                        Debit Voucher
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteExpense(exp.id, exp.title)}
                      title="Delete expense voucher"
                      className="p-2 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all cursor-pointer opacity-80 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal: Record Expense */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-in zoom-in-95">
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2.5 mb-1">
                <span className="p-2 bg-rose-50 text-rose-600 rounded-xl">
                  <Receipt className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Record Expense Voucher</h3>
                  <p className="text-xs text-slate-500">Add operating cost to your database ledger.</p>
                </div>
              </div>

              <form onSubmit={handleAddExpense} className="space-y-3.5 mt-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Expense Title / Description *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Office High-speed Fiber Internet"
                    value={newExp.title}
                    onChange={(e) => setNewExp({ ...newExp, title: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500/20 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Category *</label>
                    <select
                      value={newExp.category}
                      onChange={(e) => setNewExp({ ...newExp, category: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500/20 focus:outline-none"
                    >
                      {CATEGORY_OPTIONS.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Paid Via</label>
                    <select
                      value={newExp.paidVia}
                      onChange={(e) => setNewExp({ ...newExp, paidVia: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500/20 focus:outline-none"
                    >
                      {PAYMENT_METHODS.map((pm) => (
                        <option key={pm} value={pm}>
                          {pm}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Amount (₹) *</label>
                    <input
                      type="number"
                      required
                      min="1"
                      step="any"
                      placeholder="e.g. 1500"
                      value={newExp.amount}
                      onChange={(e) => setNewExp({ ...newExp, amount: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500/20 focus:outline-none font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Vendor / Payee</label>
                    <input
                      type="text"
                      placeholder="e.g. Airtel Broadband"
                      value={newExp.vendor}
                      onChange={(e) => setNewExp({ ...newExp, vendor: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500/20 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Notes / Voucher Reference</label>
                  <input
                    type="text"
                    placeholder="e.g. Invoice #9021 for month of November"
                    value={newExp.notes}
                    onChange={(e) => setNewExp({ ...newExp, notes: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500/20 focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <span>Save Voucher</span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </BusinessShell>
  );
}
