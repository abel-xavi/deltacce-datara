import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Eye, RefreshCw, Search, Trash2 } from 'lucide-react';
import {
  deleteEnquiry,
  getEnquiryById,
  listEnquiries,
  updateEnquiryStatus,
} from '../../../services/dataraAdminApi';
import { DATARA_PERMISSIONS, hasDataraPermission } from '../../../services/dataraAuth';
import LoadingState from '../../components/LoadingState';
import EmptyState from '../../components/EmptyState';
import ErrorState from '../../components/ErrorState';
import {
  formatKolkataDateTime,
  fromKolkataDateTimeInput,
  prettifyEnum,
  toKolkataDateTimeInput,
} from '../utils/adminFormatters';
import {
  AdminAlert,
  AdminDialog,
  AdminStatusBadge,
  ConfirmDialog,
  PaginationBar,
} from '../components/AdminUiPrimitives';

const PAGE_SIZE = 20;
const ENQUIRY_TYPES = ['contact', 'sponsorship'];
const ENQUIRY_STATUSES = ['new', 'in_review', 'handled', 'archived'];

export default function AdminEnquiriesSection({ role }) {
  const canRead = hasDataraPermission(role, DATARA_PERMISSIONS.ENQUIRIES_READ);
  const canManage = hasDataraPermission(role, DATARA_PERMISSIONS.ENQUIRIES_MANAGE);

  const [rows, setRows] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(0);
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const [detailModal, setDetailModal] = useState({
    open: false,
    loading: false,
    record: null,
    status: 'new',
    adminNotes: '',
    handledAtInput: '',
    saving: false,
    error: '',
  });

  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    record: null,
    busy: false,
    error: '',
  });

  const loadRows = useCallback(async () => {
    if (!canRead) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');

    const opts = { limit: PAGE_SIZE + 1, offset: page * PAGE_SIZE };
    if (typeFilter) opts.type = typeFilter;
    if (statusFilter) opts.status = statusFilter;

    const res = await listEnquiries(opts);
    setLoading(false);

    if (res.error) {
      setError(res.error.message || 'Unable to load enquiries.');
      setRows([]);
      setHasMore(false);
      return;
    }

    const list = res.data || [];
    setHasMore(list.length > PAGE_SIZE);
    setRows(list.slice(0, PAGE_SIZE));
  }, [canRead, page, typeFilter, statusFilter]);

  useEffect(() => {
    loadRows();
  }, [loadRows]);

  const visibleRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      [row.name, row.email, row.organisation, row.subject, row.message]
        .some((v) => String(v || '').toLowerCase().includes(q))
    );
  }, [rows, searchQuery]);

  if (!canRead) {
    return (
      <AdminAlert
        variant="error"
        title="Access Restricted"
        message="Enquiries contain personal contact information and are restricted to Admin and Super Admin roles."
      />
    );
  }

  const openDetailModal = async (row) => {
    setDetailModal({
      open: true,
      loading: true,
      record: row,
      status: row.status || 'new',
      adminNotes: row.adminNotes || '',
      handledAtInput: row.handledAt ? toKolkataDateTimeInput(row.handledAt) : '',
      saving: false,
      error: '',
    });

    const fresh = await getEnquiryById(row.id);
    if (!fresh.error && fresh.data) {
      setDetailModal((prev) => ({
        ...prev,
        loading: false,
        record: fresh.data,
        status: fresh.data.status || 'new',
        adminNotes: fresh.data.adminNotes || '',
        handledAtInput: fresh.data.handledAt ? toKolkataDateTimeInput(fresh.data.handledAt) : '',
      }));
    } else {
      setDetailModal((prev) => ({ ...prev, loading: false }));
    }
  };

  const handleSaveEnquiry = async (event) => {
    event.preventDefault();
    if (!canManage || !detailModal.record) return;

    setDetailModal((prev) => ({ ...prev, saving: true, error: '' }));

    const payload = {
      status: detailModal.status,
      adminNotes: detailModal.adminNotes.trim() || null,
    };

    if (detailModal.handledAtInput) {
      payload.handledAt = fromKolkataDateTimeInput(detailModal.handledAtInput);
    } else if (detailModal.record.handledAt) {
      payload.handledAt = null;
    }

    const res = await updateEnquiryStatus(detailModal.record.id, payload);
    if (res.error) {
      setDetailModal((prev) => ({
        ...prev,
        saving: false,
        error: res.error.message || 'Unable to update enquiry.',
      }));
      return;
    }

    setDetailModal({
      open: false,
      loading: false,
      record: null,
      status: 'new',
      adminNotes: '',
      handledAtInput: '',
      saving: false,
      error: '',
    });
    setToast({ variant: 'success', message: 'Enquiry workflow updated.' });
    loadRows();
  };

  const handleConfirmDelete = async () => {
    if (!deleteDialog.record) return;
    setDeleteDialog((prev) => ({ ...prev, busy: true, error: '' }));

    const res = await deleteEnquiry(deleteDialog.record.id);
    if (res.error) {
      setDeleteDialog((prev) => ({
        ...prev,
        busy: false,
        error: res.error.message || 'Unable to delete enquiry.',
      }));
      return;
    }

    setDeleteDialog({ open: false, record: null, busy: false, error: '' });
    setToast({ variant: 'success', message: 'Enquiry deleted permanently.' });
    loadRows();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border-2 border-[#14091E] bg-white p-5 shadow-[4px_4px_0_#14091E]">
        <div>
          <h3 className="datara-heading text-xl font-extrabold text-[#14091E]">
            Enquiries Inbox
          </h3>
          <p className="mt-1 text-xs text-[#574864]">
            Review contact and sponsorship requests, log internal notes, and update status. Rate-limit hashes are never exposed in this console.
          </p>
        </div>
        <button
          type="button"
          onClick={loadRows}
          className="inline-flex min-h-[42px] items-center gap-2 rounded border-2 border-[#14091E] bg-white px-3.5 py-2 text-xs font-bold text-[#14091E] hover:bg-[#F5E11B]"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Refresh
        </button>
      </div>

      {toast && (
        <AdminAlert
          variant={toast.variant}
          message={toast.message}
          onDismiss={() => setToast(null)}
        />
      )}

      <section
        aria-label="Enquiry filters"
        className="flex flex-wrap items-end gap-3 rounded-lg border-2 border-[#14091E] bg-white p-4"
      >
        <div className="min-w-[200px] flex-1">
          <label
            htmlFor="search-enquiries"
            className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#574864]"
          >
            Search Loaded Page
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#574864]"
              aria-hidden="true"
            />
            <input
              id="search-enquiries"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, email, organization, subject..."
              className="datara-admin-input pl-9"
            />
          </div>
        </div>

        <div className="min-w-[165px]">
          <label
            htmlFor="filter-enquiry-type"
            className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#574864]"
          >
            Type
          </label>
          <select
            id="filter-enquiry-type"
            value={typeFilter}
            onChange={(e) => {
              setPage(0);
              setTypeFilter(e.target.value);
            }}
            className="datara-admin-select"
          >
            <option value="">All Types</option>
            {ENQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {prettifyEnum(t)}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-[165px]">
          <label
            htmlFor="filter-enquiry-status"
            className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#574864]"
          >
            Status
          </label>
          <select
            id="filter-enquiry-status"
            value={statusFilter}
            onChange={(e) => {
              setPage(0);
              setStatusFilter(e.target.value);
            }}
            className="datara-admin-select"
          >
            <option value="">All Statuses</option>
            {ENQUIRY_STATUSES.map((s) => (
              <option key={s} value={s}>
                {prettifyEnum(s)}
              </option>
            ))}
          </select>
        </div>
      </section>

      {loading ? (
        <LoadingState message="Loading enquiries..." />
      ) : error ? (
        <ErrorState title="Unable to Load Enquiries" message={error} onRetry={loadRows} />
      ) : visibleRows.length === 0 ? (
        <EmptyState
          title="No Enquiries Found"
          description="No contact or sponsorship enquiries match the current filter."
        />
      ) : (
        <div>
          <div
            tabIndex={0}
            role="region"
            aria-label="Enquiries list"
            className="datara-admin-table-region shadow-[4px_4px_0_#14091E]"
          >
            <table className="datara-admin-table">
              <thead>
                <tr>
                  <th scope="col">Sender</th>
                  <th scope="col">Type</th>
                  <th scope="col">Topic / Organization</th>
                  <th scope="col">Received (IST)</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row) => (
                  <tr key={row.id}>
                    <th scope="row" className="font-bold text-[#14091E]">
                      <div>{row.name}</div>
                      <div className="text-xs font-normal text-[#574864]">{row.email}</div>
                    </th>
                    <td data-label="Type">{prettifyEnum(row.enquiryType)}</td>
                    <td data-label="Topic / Organization">
                      {row.enquiryType === 'sponsorship'
                        ? row.organisation || row.sponsorshipInterest || 'Sponsorship'
                        : row.subject || 'General Contact'}
                    </td>
                    <td data-label="Received (IST)" className="whitespace-nowrap text-xs">
                      {formatKolkataDateTime(row.createdAt)}
                    </td>
                    <td data-label="Status">
                      <AdminStatusBadge value={row.status} />
                    </td>
                    <td data-label="Actions" className="text-right whitespace-nowrap">
                      <div className="inline-flex flex-wrap items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openDetailModal(row)}
                          className="inline-flex min-h-[36px] items-center gap-1 rounded border border-[#14091E] bg-[#F5E11B] px-2.5 py-1 text-xs font-bold text-[#14091E] hover:bg-[#E61C7A] hover:text-white"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          Inspect &amp; Update
                        </button>
                        {canManage && (
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteDialog({
                                open: true,
                                record: row,
                                busy: false,
                                error: '',
                              })
                            }
                            className="inline-flex min-h-[36px] items-center gap-1 rounded border border-[#C41264] bg-white px-2.5 py-1 text-xs font-bold text-[#C41264] hover:bg-[#FFF5F9]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <PaginationBar
            page={page}
            pageSize={PAGE_SIZE}
            itemCount={visibleRows.length}
            hasMore={hasMore}
            onPageChange={setPage}
          />
        </div>
      )}

      <AdminDialog
        open={detailModal.open}
        onClose={() =>
          setDetailModal({
            open: false,
            loading: false,
            record: null,
            status: 'new',
            adminNotes: '',
            handledAtInput: '',
            saving: false,
            error: '',
          })
        }
        title={
          detailModal.record
            ? `${prettifyEnum(detailModal.record.enquiryType)} Enquiry — ${detailModal.record.name}`
            : 'Enquiry Details'
        }
        subtitle={
          detailModal.record
            ? `Received ${formatKolkataDateTime(detailModal.record.createdAt)}`
            : ''
        }
        maxWidthClass="w-full max-w-2xl"
      >
        {detailModal.open && detailModal.record && (
          <div className="space-y-5">
            {detailModal.loading && <LoadingState message="Refreshing latest enquiry details..." />}

            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-md border border-[#EAE5F0] bg-[#FAF7FD] p-4 text-xs">
              <div>
                <dt className="font-bold uppercase text-[#574864]">Name</dt>
                <dd className="mt-0.5 text-sm font-bold text-[#14091E]">{detailModal.record.name}</dd>
              </div>
              <div>
                <dt className="font-bold uppercase text-[#574864]">Email</dt>
                <dd className="mt-0.5 font-medium text-[#14091E]">{detailModal.record.email}</dd>
              </div>
              <div>
                <dt className="font-bold uppercase text-[#574864]">Phone</dt>
                <dd className="mt-0.5 text-[#14091E]">{detailModal.record.phone || '—'}</dd>
              </div>
              <div>
                <dt className="font-bold uppercase text-[#574864]">Organization</dt>
                <dd className="mt-0.5 text-[#14091E]">{detailModal.record.organisation || '—'}</dd>
              </div>
              <div>
                <dt className="font-bold uppercase text-[#574864]">Subject / Interest</dt>
                <dd className="mt-0.5 text-[#14091E]">
                  {detailModal.record.subject || detailModal.record.sponsorshipInterest || '—'}
                </dd>
              </div>
              <div>
                <dt className="font-bold uppercase text-[#574864]">Source Page</dt>
                <dd className="mt-0.5 text-[#14091E]">{detailModal.record.sourcePage || '—'}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-bold uppercase text-[#574864]">Message</dt>
                <dd className="mt-1 whitespace-pre-wrap rounded border border-[#EAE5F0] bg-white p-3 text-sm text-[#14091E]">
                  {detailModal.record.message}
                </dd>
              </div>
            </dl>

            <form onSubmit={handleSaveEnquiry} className="space-y-4 border-t border-[#EAE5F0] pt-4">
              {detailModal.error && (
                <AdminAlert
                  variant="error"
                  message={detailModal.error}
                  onDismiss={() => setDetailModal((prev) => ({ ...prev, error: '' }))}
                />
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-status-select"
                    className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#14091E]"
                  >
                    Workflow Status
                  </label>
                  <select
                    id="enquiry-status-select"
                    disabled={!canManage}
                    value={detailModal.status}
                    onChange={(e) =>
                      setDetailModal((prev) => ({ ...prev, status: e.target.value }))
                    }
                    className="datara-admin-select"
                  >
                    {ENQUIRY_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {prettifyEnum(s)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-handled-at"
                    className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#14091E]"
                  >
                    Handled At (IST, Auto on Handled)
                  </label>
                  <input
                    id="enquiry-handled-at"
                    type="datetime-local"
                    disabled={!canManage}
                    value={detailModal.handledAtInput}
                    onChange={(e) =>
                      setDetailModal((prev) => ({ ...prev, handledAtInput: e.target.value }))
                    }
                    className="datara-admin-input"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-admin-notes"
                  className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#14091E]"
                >
                  Internal Admin Notes
                </label>
                <textarea
                  id="enquiry-admin-notes"
                  rows={3}
                  disabled={!canManage}
                  value={detailModal.adminNotes}
                  onChange={(e) =>
                    setDetailModal((prev) => ({ ...prev, adminNotes: e.target.value }))
                  }
                  placeholder="Record follow-up actions, contact person, or decision notes..."
                  className="datara-admin-textarea"
                />
              </div>

              <div className="flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setDetailModal((prev) => ({ ...prev, open: false, record: null }))
                  }
                  className="inline-flex min-h-[44px] items-center justify-center rounded border-2 border-[#14091E] bg-white px-5 py-2 text-sm font-bold text-[#14091E]"
                >
                  Cancel
                </button>
                {canManage && (
                  <button
                    type="submit"
                    disabled={detailModal.saving}
                    className="datara-mono-label inline-flex min-h-[44px] items-center justify-center rounded border-2 border-[#14091E] bg-[#F5E11B] px-5 py-2 text-sm font-extrabold uppercase tracking-wider text-[#14091E] shadow-[3px_3px_0_#14091E] hover:bg-[#E61C7A] hover:text-white disabled:opacity-50"
                  >
                    {detailModal.saving ? 'Saving...' : 'Save Status & Notes'}
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </AdminDialog>

      <ConfirmDialog
        open={deleteDialog.open}
        title="Delete Enquiry?"
        message={`Permanently delete the ${deleteDialog.record?.enquiryType || ''} enquiry from "${
          deleteDialog.record?.name || ''
        }"?`}
        confirmLabel="Delete Enquiry"
        busy={deleteDialog.busy}
        errorMessage={deleteDialog.error}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteDialog({ open: false, record: null, busy: false, error: '' })}
      />
    </div>
  );
}
