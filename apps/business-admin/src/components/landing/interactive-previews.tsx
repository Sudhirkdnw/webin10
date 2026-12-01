'use client';

import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  MessageSquare,
  IndianRupee,
  QrCode,
  Sparkles,
  Receipt,
  Calendar,
  Package,
  Pill,
  ShieldCheck,
  Bell,
  Mail,
} from 'lucide-react';

interface InteractivePreviewProps {
  type: 'whatsapp' | 'billing' | 'attendance' | 'operations';
}

const STEP_LABELS: Record<InteractivePreviewProps['type'], string[]> = {
  whatsapp: [
    '1. 3-day fee expiry auto-detected',
    '2. WhatsApp alert + UPI link sent',
    '3. Member pays via UPI in 1 tap',
    '4. GST receipt & Email confirmation sent',
  ],
  billing: [
    '1. SAC 998314 GST Invoice auto-built',
    '2. Dynamic UPI QR on tax voucher',
    '3. Udhar Khata overdue tracking',
    '4. Daily cashbook & reconciliation',
  ],
  attendance: [
    '1. Reception QR Check-In Kiosk active',
    '2. Member scans QR in 1 second',
    '3. Membership & fee status verified',
    '4. Parent/Owner WhatsApp alert fired',
  ],
  operations: [
    '1. Coaching: Batches, Courses & Fees',
    '2. Salon: Stylist Slots & Bookings',
    '3. Retail: Stock Alerts & Vendors',
    '4. Pharmacy: Prescriptions & Refills',
  ],
};

export function InteractiveProductPreview({ type }: InteractivePreviewProps) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  const steps = STEP_LABELS[type] || STEP_LABELS.whatsapp;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % steps.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [paused, steps.length]);

  return (
    <div
      className="bg-white/95 backdrop-blur-sm rounded-[24px] border border-slate-200/80 shadow-xl shadow-slate-900/5 overflow-hidden flex flex-col"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Mockup Top Bar */}
      <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400 shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
          <span className="ml-2 text-[11px] font-bold text-slate-300 truncate">
            {steps[step]}
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
          LIVE DEMO
        </span>
      </div>

      {/* Interactive Mockup Canvas */}
      <div className="p-4 sm:p-5 min-h-[280px] flex flex-col justify-between bg-gradient-to-br from-slate-50 via-white to-slate-50">
        {type === 'whatsapp' && <WhatsAppStoryboard step={step} />}
        {type === 'billing' && <BillingStoryboard step={step} />}
        {type === 'attendance' && <AttendanceStoryboard step={step} />}
        {type === 'operations' && <OperationsStoryboard step={step} />}
      </div>

      {/* Stepper Controls (Grexa style prev / dots / next / replay) */}
      <div className="px-4 py-3 bg-slate-50 border-t border-slate-200/70 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStep((prev) => (prev - 1 + steps.length) % steps.length)}
            aria-label="Previous step"
            className="w-7 h-7 rounded-full border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setStep((prev) => (prev + 1) % steps.length)}
            aria-label="Next step"
            className="w-7 h-7 rounded-full border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {steps.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setStep(idx)}
              aria-label={`Step ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                step === idx ? 'w-6 bg-indigo-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setStep(0)}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay</span>
        </button>
      </div>
    </div>
  );
}

function WhatsAppStoryboard({ step }: { step: number }) {
  return (
    <div className="space-y-3">
      {/* Mini WhatsApp Header */}
      <div className="flex items-center justify-between bg-[#075E54] text-white px-3.5 py-2.5 rounded-2xl shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-center">
            W
          </div>
          <div>
            <div className="text-xs font-bold leading-tight flex items-center gap-1">
              <span>IronFit Club · Official</span>
              <CheckCircle2 className="w-3 h-3 text-emerald-300" />
            </div>
            <div className="text-[10px] text-emerald-100">Meta Cloud API · Automated</div>
          </div>
        </div>
        <MessageSquare className="w-4 h-4 text-emerald-200" />
      </div>

      {/* Chat Thread */}
      <div className="space-y-2.5 bg-[#EFEAE2] p-3.5 rounded-2xl border border-slate-200/70 min-h-[185px]">
        <div className="bg-white rounded-xl rounded-tl-none p-2.5 shadow-2xs max-w-[90%] text-[11px] text-slate-700">
          <span className="font-bold text-emerald-700 block text-[10px] mb-0.5">
            {step === 0 ? 'Auto Trigger Queued (3 Days Before Expiry)' : 'Fee Renewal Reminder'}
          </span>
          Namaste <strong>Rahul Sharma</strong>, aapka Monthly Pro Plan <strong>3 din mein expire</strong> ho raha hai (₹1,999).
        </div>

        {step >= 1 && (
          <div className="bg-white rounded-xl rounded-tl-none p-2.5 shadow-2xs max-w-[90%] text-[11px] text-slate-700 animate-in fade-in duration-300">
            <div className="flex items-center justify-between bg-indigo-50 border border-indigo-100 rounded-lg px-2.5 py-1.5">
              <span className="font-bold text-indigo-700 text-[10px]">Pay via UPI · Zero Fee</span>
              <span className="px-2 py-0.5 bg-indigo-600 text-white rounded text-[10px] font-bold">
                Pay ₹1,999 →
              </span>
            </div>
          </div>
        )}

        {step >= 2 && (
          <div className="flex justify-end animate-in fade-in duration-300">
            <div className="bg-[#D9FDD3] rounded-xl rounded-tr-none px-3 py-1.5 text-[11px] text-slate-800 shadow-2xs font-medium">
              Paid via GPay ✅ TXN #UPI98421
            </div>
          </div>
        )}

        {step >= 3 && (
          <div className="bg-white rounded-xl rounded-tl-none p-2.5 shadow-2xs max-w-[92%] text-[11px] text-slate-700 border-l-4 border-emerald-500 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900">GST Invoice #INV-2041.pdf</span>
              <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                <Mail className="w-3 h-3" /> Email Sent
              </span>
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5">Membership renewed for 30 days automatically.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function BillingStoryboard({ step }: { step: number }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
            <Receipt className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-extrabold text-slate-900">Webin10 Finance & GST Suite</div>
            <div className="text-[10px] text-slate-500">SAC 998314 · UPI QR · Udhar Khata</div>
          </div>
        </div>
        <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          {step === 2 ? 'Khata Alert' : step === 3 ? 'Reconciled' : '₹2,358.82'}
        </span>
      </div>

      {step <= 1 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-3.5 space-y-2.5 shadow-2xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <div>
              <p className="text-[11px] font-bold text-slate-900">TAX INVOICE #W10-884</p>
              <p className="text-[10px] text-slate-500">GSTIN: 10ABCDE1234F1Z5 · Apex Academy</p>
            </div>
            <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-[10px] font-bold">18% GST</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px] bg-slate-50 p-2 rounded-xl">
            <div>
              <span className="text-slate-400 block">Base Fee</span>
              <span className="font-bold text-slate-800">₹1,999.00</span>
            </div>
            <div>
              <span className="text-slate-400 block">CGST (9%)</span>
              <span className="font-bold text-slate-800">₹179.91</span>
            </div>
            <div>
              <span className="text-slate-400 block">SGST (9%)</span>
              <span className="font-bold text-slate-800">₹179.91</span>
            </div>
          </div>
          {step === 1 && (
            <div className="flex items-center justify-between bg-indigo-50 border border-indigo-200 rounded-xl p-2.5 animate-in fade-in duration-300">
              <div className="flex items-center gap-2">
                <QrCode className="w-7 h-7 text-indigo-700" />
                <div className="text-[10px]">
                  <div className="font-bold text-indigo-950">Embedded UPI QR Code</div>
                  <div className="text-indigo-700">Scan via PhonePe / GPay / Paytm</div>
                </div>
              </div>
              <span className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg text-[10px] font-bold">
                PDF Ready
              </span>
            </div>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-3.5 space-y-2 shadow-2xs animate-in fade-in duration-300">
          <div className="text-[11px] font-bold text-slate-900 mb-1">Digital Udhar Khata Ledger</div>
          {[
            { name: 'Sharma Ji Store', due: '₹4,500', badge: 'OVERDUE', cls: 'bg-rose-50 text-rose-700' },
            { name: 'Ananya Deshmukh (Fee Due)', due: '₹15,000', badge: 'PENDING', cls: 'bg-amber-50 text-amber-700' },
          ].map((row, idx) => (
            <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
              <div>
                <div className="text-[11px] font-bold text-slate-800">{row.name}</div>
                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${row.cls}`}>{row.badge}</span>
              </div>
              <div className="text-right">
                <div className="text-xs font-black text-slate-900">{row.due}</div>
                <span className="text-[10px] text-emerald-600 font-bold">Send Reminder →</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {step === 3 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-3.5 space-y-2.5 shadow-2xs animate-in fade-in duration-300">
          <div className="text-[11px] font-bold text-slate-900">Expenses & Settlement Reconciliation</div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
              <span className="text-[10px] text-emerald-700 font-semibold block">Today Collection</span>
              <span className="text-sm font-black text-emerald-900">₹34,850</span>
            </div>
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-100">
              <span className="text-[10px] text-rose-700 font-semibold block">Petty Cash Expenses</span>
              <span className="text-sm font-black text-rose-900">₹2,140</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 bg-slate-50 px-3 py-2 rounded-xl">
            <span>Net Verified Balance</span>
            <span className="text-indigo-600 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> ₹32,710 Synced
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function AttendanceStoryboard({ step }: { step: number }) {
  return (
    <div className="space-y-3">
      <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-cyan-400" />
            <div>
              <div className="text-xs font-bold">Reception QR Kiosk Mode</div>
              <div className="text-[10px] text-slate-400">Main Branch · Instant Verification</div>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </div>

        <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-3 flex items-center justify-between">
          {step === 0 ? (
            <div className="flex items-center gap-3 w-full">
              <div className="w-12 h-12 rounded-xl bg-white p-1.5 text-slate-900 flex items-center justify-center shrink-0">
                <QrCode className="w-9 h-9" />
              </div>
              <div className="text-[11px] text-slate-300">
                <strong className="text-white block">Ready for Check-In</strong>
                Members or students scan desk QR or tap card to mark daily attendance.
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between w-full animate-in fade-in duration-300">
              <div>
                <div className="text-xs font-bold text-white">Aarav Gupta · Roll #APEX-042</div>
                <div className="text-[10px] text-cyan-300">NEET Batch A · 08:58 AM Check-in</div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                {step >= 2 ? 'PLAN ACTIVE ✓' : 'SCANNING...'}
              </span>
            </div>
          )}
        </div>

        {step >= 3 && (
          <div className="bg-purple-500/20 border border-purple-400/30 rounded-xl px-3 py-2 flex items-center justify-between text-[11px] animate-in fade-in duration-300">
            <span className="flex items-center gap-1.5 text-purple-200">
              <Bell className="w-3.5 h-3.5 text-purple-300" />
              Parent & Owner WhatsApp Alert Delivered
            </span>
            <span className="text-[10px] font-bold text-emerald-300">Sent</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          { label: 'Checked In', val: '148' },
          { label: 'On-Time', val: '94%' },
          { label: 'Alerts Fired', val: '148' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl border border-slate-200/80 py-2 px-2">
            <div className="text-xs font-black text-slate-900">{stat.val}</div>
            <div className="text-[10px] text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OperationsStoryboard({ step }: { step: number }) {
  const scenes = [
    {
      badge: 'Coaching & Dance Academy',
      icon: Sparkles,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
      title: 'Batches, Courses & Student Admissions',
      rows: [
        { k: 'NEET Dropper Batch A', v: '42 / 50 Seats · 9 AM' },
        { k: 'Class 10 CBSE Crash', v: 'Fee ₹12,000 · Auto Receipts' },
      ],
    },
    {
      badge: 'Salons & Wellness Studios',
      icon: Calendar,
      color: 'text-rose-600 bg-rose-50 border-rose-200',
      title: 'Stylist Appointments & Service Menu',
      rows: [
        { k: 'Sunita Mehra · Keratin Spa', v: '11:00 AM · Confirmed ✓' },
        { k: 'Kavita Roy (Lead Stylist)', v: '₹2,499 Billed' },
      ],
    },
    {
      badge: 'Retail & Wholesale Stores',
      icon: Package,
      color: 'text-amber-700 bg-amber-50 border-amber-200',
      title: 'SKU Inventory, Procurement & Vendors',
      rows: [
        { k: 'Organic Basmati Rice 5kg', v: '65 Units · In Stock' },
        { k: 'Sunflower Oil 1L', v: '12 Units · LOW STOCK ALERT' },
      ],
    },
    {
      badge: 'Pharmacies & Medical Clinics',
      icon: Pill,
      color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      title: 'Prescription Tracking & Auto Refills',
      rows: [
        { k: 'Amoxicillin 500mg · Batch B21', v: 'Refill Due in 2 Days' },
        { k: 'WhatsApp Refill Reminder', v: 'Scheduled Automatically ✓' },
      ],
    },
  ];

  const current = scenes[step % scenes.length];
  const Icon = current.icon;

  return (
    <div className="space-y-3 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${current.color}`}>
          <Icon className="w-3.5 h-3.5" />
          <span>{current.badge}</span>
        </span>
        <span className="text-[10px] font-bold text-slate-400">Auto-Enabled Module</span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5 shadow-2xs">
        <div className="text-xs font-extrabold text-slate-900">{current.title}</div>
        {current.rows.map((r, i) => (
          <div key={i} className="flex items-center justify-between bg-slate-50 px-3 py-2.5 rounded-xl border border-slate-100 text-[11px]">
            <span className="font-semibold text-slate-800">{r.k}</span>
            <span className="font-bold text-indigo-600">{r.v}</span>
          </div>
        ))}
      </div>

      <div className="text-[11px] text-slate-500 flex items-center justify-between px-1">
        <span>Plus: Staff Rosters, Email Hub & Multi-Branch RBAC</span>
        <span className="font-bold text-slate-800 flex items-center gap-1">
          <IndianRupee className="w-3 h-3" /> All Included
        </span>
      </div>
    </div>
  );
}
