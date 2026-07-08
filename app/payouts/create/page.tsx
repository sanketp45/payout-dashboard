'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, X, Upload } from 'lucide-react';
import { DashboardLayout } from '@/src/components/DashboardLayout';
import { Input } from '@/src/components/Input';
import { Button } from '@/src/components/Button';
import styles from './page.module.css';

type Tab = 'manual' | 'csv';

interface VendorRow {
  id: number;
  vendorName: string;
  amount: string;
}

interface VendorErrors {
  vendorName: string;
  amount: string;
}

// Strip non-numeric characters; allow at most one decimal point
function sanitizeAmount(val: string): string {
  const numeric = val.replace(/[^0-9.]/g, '');
  const dot = numeric.indexOf('.');
  if (dot === -1) return numeric;
  return numeric.slice(0, dot + 1) + numeric.slice(dot + 1).replace(/\./g, '');
}

export default function CreatePayoutBatchPage() {
  const [tab, setTab] = useState<Tab>('manual');
  const [batchName, setBatchName] = useState('');
  const [description, setDescription] = useState('');
  const [vendors, setVendors] = useState<VendorRow[]>([
    { id: 1, vendorName: '', amount: '' },
  ]);
  const [csvFile, setCsvFile] = useState<File | null>(null);

  // Validation errors — only populated after first Review Batch click
  const [batchNameError, setBatchNameError] = useState('');
  const [vendorErrors, setVendorErrors] = useState<Record<number, VendorErrors>>({});
  const [csvError, setCsvError] = useState('');

  // ── Row management ──────────────────────────────────
  function addVendor() {
    setVendors((prev) => [...prev, { id: Date.now(), vendorName: '', amount: '' }]);
  }

  function removeVendor(id: number) {
    if (vendors.length <= 1) return;
    setVendors((prev) => prev.filter((v) => v.id !== id));
    setVendorErrors((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function updateVendor(id: number, field: 'vendorName' | 'amount', value: string) {
    setVendors((prev) =>
      prev.map((v) => (v.id === id ? { ...v, [field]: value } : v)),
    );
    // Clear error for this specific field as soon as the user edits it
    setVendorErrors((prev) => ({
      ...prev,
      [id]: { ...prev[id], [field]: '' },
    }));
  }

  // ── Validation ──────────────────────────────────────
  function validate(): boolean {
    let valid = true;

    // Batch name
    if (!batchName.trim()) {
      setBatchNameError('Batch name is required');
      valid = false;
    } else {
      setBatchNameError('');
    }

    // Manual entry rows
    if (tab === 'manual') {
      const newVendorErrors: Record<number, VendorErrors> = {};
      for (const v of vendors) {
        const rowErrors: VendorErrors = { vendorName: '', amount: '' };
        if (!v.vendorName.trim()) {
          rowErrors.vendorName = 'Vendor name is required';
          valid = false;
        }
        const amt = parseFloat(v.amount);
        if (!v.amount.trim() || isNaN(amt) || amt <= 0) {
          rowErrors.amount = 'Enter a valid amount';
          valid = false;
        }
        newVendorErrors[v.id] = rowErrors;
      }
      setVendorErrors(newVendorErrors);
    }

    // CSV upload
    if (tab === 'csv') {
      if (!csvFile) {
        setCsvError('Please upload a CSV file');
        valid = false;
      } else {
        setCsvError('');
      }
    }

    return valid;
  }

  function handleReview() {
    if (validate()) {
      console.log('Batch ready for review');
    }
  }

  // Only show remove buttons when there are 2+ rows
  const showRemoveBtn = vendors.length > 1;

  return (
    <DashboardLayout activeItem="Payouts">
      <div className={styles.page}>

        {/* Back link + heading */}
        <div className={styles.headingArea}>
          <Link href="/payouts" className={styles.backLink}>
            <ChevronLeft size={16} />
            Back
          </Link>
          <h1 className={styles.heading}>Create Payout Batch</h1>
        </div>

        {/* Form card */}
        <div className={styles.card}>

          {/* ── Section 1: Batch Details ─────────────────────── */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Batch Details</h2>
            <div className={styles.fieldGrid}>
              <Input
                label="Batch Name"
                placeholder="e.g. June Vendor Payouts"
                value={batchName}
                onChange={(val) => {
                  setBatchName(val);
                  if (batchNameError) setBatchNameError('');
                }}
                error={batchNameError || undefined}
              />
              <Input
                label="Description (optional)"
                placeholder="Add notes about this batch…"
                value={description}
                onChange={setDescription}
              />
            </div>
          </section>

          <hr className={styles.divider} />

          {/* ── Section 2: Add Payouts ───────────────────────── */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Add Payouts</h2>

            {/* Tabs */}
            <div className={styles.tabs}>
              <button
                className={`${styles.tab}${tab === 'manual' ? ` ${styles.tabActive}` : ''}`}
                onClick={() => setTab('manual')}
              >
                Manual Entry
              </button>
              <button
                className={`${styles.tab}${tab === 'csv' ? ` ${styles.tabActive}` : ''}`}
                onClick={() => setTab('csv')}
              >
                Upload CSV
              </button>
            </div>

            {/* Manual Entry */}
            {tab === 'manual' && (
              <div className={styles.vendorList}>
                <div
                  className={
                    showRemoveBtn ? styles.vendorHeader : styles.vendorHeaderSingle
                  }
                >
                  <span className={styles.colLabel}>Vendor Name</span>
                  <span className={styles.colLabel}>Amount (₹)</span>
                </div>
                {vendors.map((v) => (
                  <div
                    key={v.id}
                    className={showRemoveBtn ? styles.vendorRow : styles.vendorRowSingle}
                  >
                    <Input
                      label=""
                      placeholder="Enter vendor name"
                      value={v.vendorName}
                      onChange={(val) => updateVendor(v.id, 'vendorName', val)}
                      error={vendorErrors[v.id]?.vendorName || undefined}
                    />
                    <Input
                      label=""
                      placeholder="0.00"
                      value={v.amount}
                      onChange={(val) => updateVendor(v.id, 'amount', sanitizeAmount(val))}
                      error={vendorErrors[v.id]?.amount || undefined}
                    />
                    {showRemoveBtn && (
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeVendor(v.id)}
                        aria-label="Remove vendor"
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>
                ))}
                <Button variant="ghost" size="sm" onClick={addVendor}>
                  + Add Vendor
                </Button>
              </div>
            )}

            {/* Upload CSV */}
            {tab === 'csv' && (
              <div>
                <div className={styles.uploadArea}>
                  <Upload size={24} className={styles.uploadIcon} />
                  <p className={styles.uploadText}>
                    Drop your CSV here or click to upload
                  </p>
                  <p className={styles.uploadSub}>.csv files only · max 5 MB</p>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => document.getElementById('csv-input')?.click()}
                  >
                    Browse Files
                  </Button>
                  <input
                    id="csv-input"
                    type="file"
                    accept=".csv"
                    className={styles.fileInput}
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;
                      setCsvFile(file);
                      if (file) setCsvError('');
                    }}
                  />
                </div>
                {csvFile && (
                  <p className={styles.csvFileName}>{csvFile.name}</p>
                )}
                {csvError && (
                  <p className={styles.csvError}>{csvError}</p>
                )}
              </div>
            )}
          </section>

          {/* ── Action row ───────────────────────────────────── */}
          <div className={styles.actionRow}>
            <Link href="/payouts">
              <Button variant="ghost">Cancel</Button>
            </Link>
            <Button variant="primary" onClick={handleReview}>
              Review Batch
            </Button>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}
