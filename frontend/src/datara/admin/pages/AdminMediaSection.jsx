import React, { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { CONTENT_ENTITIES } from '../config/contentEntities';
import LoadingState from '../../components/LoadingState';
import ErrorState from '../../components/ErrorState';
import EmptyState from '../../components/EmptyState';
import { AdminStatusBadge } from '../components/AdminUiPrimitives';
import MediaSlotManager from '../components/MediaSlotManager';

const MEDIA_MODULES = Object.values(CONTENT_ENTITIES).filter(
  (cfg) => (cfg.mediaSlots || []).length > 0
);

export default function AdminMediaSection({ role }) {
  const [selectedModuleKey, setSelectedModuleKey] = useState(MEDIA_MODULES[0].key);
  const [records, setRecords] = useState([]);
  const [selectedRecordId, setSelectedRecordId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const moduleConfig = CONTENT_ENTITIES[selectedModuleKey] || MEDIA_MODULES[0];

  const loadModuleRecords = useCallback(async () => {
    setLoading(true);
    setError('');
    const res = await moduleConfig.api.list({ limit: 100 });
    setLoading(false);
    if (res.error) {
      setError(res.error.message || 'Unable to load records for media management.');
      setRecords([]);
      return;
    }
    const list = res.data || [];
    setRecords(list);
    setSelectedRecordId((prev) =>
      list.some((item) => item.id === prev) ? prev : list[0]?.id || ''
    );
  }, [moduleConfig]);

  useEffect(() => {
    loadModuleRecords();
  }, [loadModuleRecords]);

  const activeRecord = records.find((r) => r.id === selectedRecordId) || null;

  return (
    <div className="space-y-5">
      <div className="rounded-lg border-2 border-[#14091E] bg-white p-5 shadow-[4px_4px_0_#14091E]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="datara-heading text-xl font-extrabold text-[#14091E]">
              Media Staging &amp; Promotion
            </h3>
            <p className="mt-1 text-xs text-[#574864]">
              Uploads enter <code>datara-private-staging</code> via validated Edge Functions. Admins promote inspected assets to <code>datara-public-media</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={loadModuleRecords}
            className="inline-flex min-h-[40px] items-center gap-2 rounded border-2 border-[#14091E] bg-white px-3.5 py-2 text-xs font-bold text-[#14091E] hover:bg-[#F5E11B]"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Refresh
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="media-module-select"
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#574864]"
            >
              Content Type
            </label>
            <select
              id="media-module-select"
              value={selectedModuleKey}
              onChange={(e) => {
                setSelectedModuleKey(e.target.value);
                setSelectedRecordId('');
              }}
              className="datara-admin-select"
            >
              {MEDIA_MODULES.map((mod) => (
                <option key={mod.key} value={mod.key}>
                  {mod.title} ({mod.mediaSlots.map((s) => s.slot).join(', ')})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="media-record-select"
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#574864]"
            >
              Target {moduleConfig.singular}
            </label>
            <select
              id="media-record-select"
              disabled={loading || records.length === 0}
              value={selectedRecordId}
              onChange={(e) => setSelectedRecordId(e.target.value)}
              className="datara-admin-select"
            >
              {records.length === 0 ? (
                <option value="">No records available</option>
              ) : (
                records.map((rec) => (
                  <option key={rec.id} value={rec.id}>
                    {rec.title || rec.name || rec.id} ({rec.status})
                  </option>
                ))
              )}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <LoadingState message={`Loading ${moduleConfig.title.toLowerCase()}...`} />
      ) : error ? (
        <ErrorState
          title="Unable to Load Media Targets"
          message={error}
          onRetry={loadModuleRecords}
        />
      ) : !activeRecord ? (
        <EmptyState
          title={`No ${moduleConfig.title} Found`}
          description={`Create a ${moduleConfig.singular.toLowerCase()} first before attaching media.`}
        />
      ) : (
        <div className="space-y-4 rounded-lg border-2 border-[#14091E] bg-white p-5 shadow-[4px_4px_0_#14091E]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE5F0] pb-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#574864]">
                Selected {moduleConfig.singular}
              </p>
              <h4 className="datara-heading text-lg font-extrabold text-[#14091E]">
                {activeRecord.title || activeRecord.name}
              </h4>
            </div>
            <AdminStatusBadge value={activeRecord.status} />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {moduleConfig.mediaSlots.map((slotCfg) => (
              <MediaSlotManager
                key={`${activeRecord.id}-${slotCfg.slot}`}
                entityType={slotCfg.entityType}
                entityId={activeRecord.id}
                slot={slotCfg.slot}
                label={slotCfg.label}
                bucketColumn={slotCfg.bucketCol}
                pathColumn={slotCfg.pathCol}
                externalUrlColumn={slotCfg.externalCol}
                record={activeRecord}
                role={role}
                onUpdated={(updatedRow) => {
                  if (updatedRow) {
                    setRecords((prev) =>
                      prev.map((item) => (item.id === updatedRow.id ? updatedRow : item))
                    );
                  } else {
                    loadModuleRecords();
                  }
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
