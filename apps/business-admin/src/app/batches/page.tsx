'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BusinessShell } from '@/components/business-shell';
import {
  BookOpen,
  Users,
  Calendar,
  Clock,
  Plus,
  Search,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  X,
  Trash2,
  Loader2,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import { useActiveTenant } from '@/lib/tenant';
import { getApiBaseUrl } from '@/lib/api';

interface BatchItem {
  id: string;
  name: string;
  instructor: string;
  schedule: string;
  enrolled: number;
  capacity: number;
  fee: string;
  status: string;
  roomNo?: string | null;
}

export default function BatchesCoursesPage() {
  const { tenantId, tenantName } = useActiveTenant();
  const API_BASE = getApiBaseUrl();

  const [batches, setBatches] = useState<BatchItem[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    totalEnrolled: 0,
    totalCapacity: 0,
    averageOccupancyPct: 0,
  });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const [newBatch, setNewBatch] = useState({
    name: '',
    instructor: '',
    schedule: '',
    capacity: '40',
    fee: '',
    roomNo: '',
    status: 'ACTIVE',
  });

  const loadBatches = async () => {
    if (!tenantId) return;
    setLoading(true);
    try {
      const url = new URL(`${API_BASE}/tenants/${tenantId}/batches`);
      if (searchQuery.trim()) url.searchParams.set('search', searchQuery.trim());
      if (statusFilter !== 'ALL') url.searchParams.set('status', statusFilter);

      const res = await fetch(url.toString());
      const data = await res.json();
      if (data.success) {
        setBatches(data.batches || []);
        if (data.stats) setStats(data.stats);
      }
    } catch (err) {
      console.error('Failed to load batches:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBatches();
  }, [tenantId, statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadBatches();
  };

  const handleAddBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBatch.name.trim() || !tenantId) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/tenants/${tenantId}/batches`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newBatch.name.trim(),
          instructor: newBatch.instructor.trim() || 'Lead Faculty',
          schedule: newBatch.schedule.trim() || 'Standard Schedule',
          capacity: parseInt(newBatch.capacity) || 40,
          fee: newBatch.fee.trim() || '₹10,000 / batch',
          roomNo: newBatch.roomNo.trim() || undefined,
          status: newBatch.status || 'ACTIVE',
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Failed to create batch');
      }

      setNotice(`Batch "${newBatch.name}" created and synced with live database!`);
      setIsAddModalOpen(false);
      setNewBatch({
        name: '',
        instructor: '',
        schedule: '',
        capacity: '40',
        fee: '',
        roomNo: '',
        status: 'ACTIVE',
      });
      loadBatches();
      setTimeout(() => setNotice(null), 4000);
    } catch (err: any) {
      alert(err.message || 'Error creating batch');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteBatch = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to remove batch "${name}"?`)) return;
    try {
      const res = await fetch(`${API_BASE}/tenants/${tenantId}/batches/${id}`, {
        method: 'DELETE',
      });
      const json = await res.json();
      if (json.success) {
        setNotice(`Batch "${name}" deleted.`);
        loadBatches();
        setTimeout(() => setNotice(null), 3000);
      }
    } catch (err) {
      alert('Failed to delete batch');
    }
  };

  return (
    <BusinessShell>
      <div className="space-y-6">
        {notice && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs font-semibold text-emerald-800 animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{notice}</span>
            </div>
            <button onClick={() => setNotice(null)} className="text-emerald-500 hover:text-emerald-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Top Header Card */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-indigo-50 text-indigo-600 rounded-2xl border border-indigo-100">
              <BookOpen className="w-6 h-6" />
            </span>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">Courses & Batches Management</h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Organize classrooms, assign faculty, monitor seat capacities, and student schedules for {tenantName}.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={loadBatches}
              title="Refresh batches"
              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl transition-all cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-bold shadow-sm shadow-indigo-600/20 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Batch</span>
            </button>
          </div>
        </div>

        {/* 3 Metric Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs">
            <div className="text-xs font-semibold text-slate-500 mb-1">Total Active Batches</div>
            <div className="text-2xl font-black text-slate-900">{stats.total}</div>
            <div className="text-[11px] text-emerald-600 font-bold mt-1">{stats.active} Currently Enrolling</div>
          </div>
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs">
            <div className="text-xs font-semibold text-slate-500 mb-1">Enrolled Students / Seats</div>
            <div className="text-2xl font-black text-indigo-600">
              {stats.totalEnrolled} <span className="text-sm text-slate-400 font-normal">/ {stats.totalCapacity} capacity</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-1">Across all active course batches</div>
          </div>
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs">
            <div className="text-xs font-semibold text-slate-500 mb-1">Average Batch Occupancy</div>
            <div className="text-2xl font-black text-slate-900">{stats.averageOccupancyPct}%</div>
            <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2 overflow-hidden">
              <div
                className="bg-indigo-600 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, stats.averageOccupancyPct)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Batches Table / List Area */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
            <form onSubmit={handleSearchSubmit} className="relative max-w-sm w-full">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search batch name or faculty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs w-full focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium"
              />
            </form>

            <div className="flex items-center gap-1.5 text-xs">
              {['ALL', 'ACTIVE', 'FULL'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                    statusFilter === st
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {st === 'ALL' ? 'All Batches' : st}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="p-12 text-center text-slate-400 flex flex-col items-center justify-center gap-2">
              <Loader2 className="w-6 h-6 animate-spin text-indigo-500" />
              <span className="text-xs font-semibold">Connecting to live database...</span>
            </div>
          ) : batches.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-600">No Batches Found</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Click &quot;Create New Batch&quot; to add your first course schedule.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {batches.map((b) => (
                <div
                  key={b.id}
                  className="p-5 hover:bg-slate-50/80 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-extrabold text-slate-900 text-sm tracking-tight">{b.name}</span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          b.status === 'FULL'
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        }`}
                      >
                        {b.status}
                      </span>
                      {b.roomNo && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-600 font-mono rounded">
                          {b.roomNo}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 flex flex-wrap items-center gap-3">
                      <span className="flex items-center gap-1.5 font-medium text-slate-700">
                        <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
                        {b.instructor}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {b.schedule}
                      </span>
                      <span className="font-bold text-slate-900">{b.fee}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end md:self-center">
                    <div className="text-right min-w-[110px]">
                      <div className="text-xs font-bold text-slate-800">
                        {b.enrolled} / {b.capacity} Students
                      </div>
                      <div className="w-28 bg-slate-100 rounded-full h-1.5 mt-1 overflow-hidden">
                        <div
                          className={`h-1.5 rounded-full ${
                            b.enrolled >= b.capacity ? 'bg-rose-500' : 'bg-indigo-600'
                          }`}
                          style={{
                            width: `${Math.min(100, Math.round(((b.enrolled || 0) / (b.capacity || 1)) * 100))}%`,
                          }}
                        />
                      </div>
                    </div>

                    <Link
                      href="/customers"
                      className="px-3 py-2 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1"
                    >
                      <Users className="w-3.5 h-3.5" />
                      <span>Students</span>
                    </Link>

                    <button
                      onClick={() => handleDeleteBatch(b.id, b.name)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all cursor-pointer"
                      title="Delete Batch"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Create Batch Modal */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative animate-in zoom-in-95">
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-base font-extrabold text-slate-900 mb-1">Create New Academic Batch</h3>
              <p className="text-xs text-slate-500 mb-4">Assign classroom, lead faculty, schedule, and seating capacity.</p>

              <form onSubmit={handleAddBatch} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Batch / Course Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Class 11 Chemistry Mastery"
                    value={newBatch.name}
                    onChange={(e) => setNewBatch({ ...newBatch, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Faculty / Lead Instructor</label>
                  <input
                    type="text"
                    placeholder="e.g. Prof. R. K. Sharma"
                    value={newBatch.instructor}
                    onChange={(e) => setNewBatch({ ...newBatch, instructor: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Schedule & Timetable</label>
                    <input
                      type="text"
                      placeholder="Daily (09:00 AM - 01:00 PM)"
                      value={newBatch.schedule}
                      onChange={(e) => setNewBatch({ ...newBatch, schedule: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Classroom / Room No</label>
                    <input
                      type="text"
                      placeholder="e.g. Hall 2"
                      value={newBatch.roomNo}
                      onChange={(e) => setNewBatch({ ...newBatch, roomNo: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Seating Capacity</label>
                    <input
                      type="number"
                      placeholder="40"
                      value={newBatch.capacity}
                      onChange={(e) => setNewBatch({ ...newBatch, capacity: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Fee Amount</label>
                    <input
                      type="text"
                      placeholder="e.g. ₹25,000 / year"
                      value={newBatch.fee}
                      onChange={(e) => setNewBatch({ ...newBatch, fee: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white"
                    />
                  </div>
                </div>
                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-sm cursor-pointer transition-all flex items-center justify-center gap-1.5"
                  >
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    <span>{isSubmitting ? 'Saving...' : 'Save Batch'}</span>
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
