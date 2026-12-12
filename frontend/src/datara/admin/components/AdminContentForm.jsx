import React, { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  DATARA_PERMISSIONS,
  hasDataraPermission,
} from '../../../services/dataraAuth';
import {
  fromKolkataDateTimeInput,
  prettifyEnum,
  slugifyText,
  toKolkataDateTimeInput,
  tryParseJsonText,
} from '../utils/adminFormatters';
import { EDITOR_ALLOWED_STATUSES } from '../config/contentEntities';
import { AdminAlert } from './AdminUiPrimitives';
import MediaSlotManager from './MediaSlotManager';

function buildInitialValues(entityConfig, record, isCreate) {
  const initial = {};
  for (const field of entityConfig.fields) {
    const raw = record?.[field.name];
    if (field.type === 'checkbox') {
      initial[field.name] =
        typeof raw === 'boolean' ? raw : Boolean(field.defaultValue);
    } else if (field.type === 'number') {
      initial[field.name] =
        raw !== null && raw !== undefined
          ? String(raw)
          : field.defaultValue !== undefined
          ? String(field.defaultValue)
          : '0';
    } else if (field.type === 'datetime-ist') {
      initial[field.name] = raw ? toKolkataDateTimeInput(raw) : '';
    } else if (field.type === 'json-any' || field.type === 'json-object') {
      const target = raw !== undefined ? raw : field.defaultValue ?? {};
      initial[field.name] = JSON.stringify(target, null, 2);
    } else {
      initial[field.name] =
        raw !== null && raw !== undefined
          ? String(raw)
          : isCreate && field.defaultValue !== undefined
          ? String(field.defaultValue)
          : '';
    }
  }
  return initial;
}

function validateAndBuildPayload(entityConfig, values, currentRecord, isCreate, role) {
  const payload = {};
  const canPublish = hasDataraPermission(role, DATARA_PERMISSIONS.CONTENT_PUBLISH);

  for (const field of entityConfig.fields) {
    const rawVal = values[field.name];

    if (field.type === 'checkbox') {
      payload[field.name] = Boolean(rawVal);
      continue;
    }

    if (field.type === 'number') {
      const str = String(rawVal ?? '').trim();
      if (!str && field.required) {
        return { payload: null, error: `${field.label} is required.` };
      }
      if (!str) {
        payload[field.name] = 0;
        continue;
      }
      const parsed = Number(str);
      if (!Number.isInteger(parsed)) {
        return { payload: null, error: `${field.label} must be an integer.` };
      }
      payload[field.name] = parsed;
      continue;
    }

    if (field.type === 'json-any' || field.type === 'json-object') {
      const { value, error } = tryParseJsonText(rawVal);
      if (error) {
        return { payload: null, error: `${field.label}: ${error}` };
      }
      if (
        field.type === 'json-object' &&
        (value === null || typeof value !== 'object' || Array.isArray(value))
      ) {
        return {
          payload: null,
          error: `${field.label} must be a JSON object (e.g. {}).`,
        };
      }
      payload[field.name] = value;
      continue;
    }

    if (field.type === 'datetime-ist') {
      const trimmed = typeof rawVal === 'string' ? rawVal.trim() : '';
      payload[field.name] = trimmed ? fromKolkataDateTimeInput(trimmed) : null;
      continue;
    }

    const trimmed = typeof rawVal === 'string' ? rawVal.trim() : '';

    if (field.required && !trimmed) {
      return { payload: null, error: `${field.label} is required.` };
    }

    if (field.type === 'url' && trimmed && !/^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(trimmed)) {
      return {
        payload: null,
        error: `${field.label} must be a valid http:// or https:// URL.`,
      };
    }

    if (field.pattern && trimmed && !new RegExp(field.pattern).test(trimmed)) {
      return {
        payload: null,
        error: `${field.label} format is invalid.${field.help ? ` ${field.help}` : ''}`,
      };
    }

    payload[field.name] = trimmed ? trimmed : null;
  }

  if (entityConfig.hasStatusField && payload.status) {
    if (!canPublish && !EDITOR_ALLOWED_STATUSES.includes(payload.status)) {
      return {
        payload: null,
        error: 'Editors may only set status to draft or unpublished.',
      };
    }
    if (payload.status === 'scheduled' && !payload.published_at) {
      return {
        payload: null,
        error: 'Scheduled status requires a future Published At (IST) timestamp.',
      };
    }
    if (payload.status === 'published') {
      const stagingSlot = (entityConfig.mediaSlots || []).find(
        (slot) => currentRecord?.[slot.bucketCol] === 'datara-private-staging'
      );
      if (stagingSlot) {
        return {
          payload: null,
          error: `Promote staged "${stagingSlot.label}" asset to datara-public-media before publishing.`,
        };
      }
    }
  }

  if (payload.start_at && payload.end_at && new Date(payload.end_at) < new Date(payload.start_at)) {
    return { payload: null, error: 'End Time must be equal to or after Start Time.' };
  }
  if (
    payload.performance_start_at &&
    payload.performance_end_at &&
    new Date(payload.performance_end_at) < new Date(payload.performance_start_at)
  ) {
    return {
      payload: null,
      error: 'Set End time must be equal to or after Set Start time.',
    };
  }

  if (entityConfig.key === 'gallery') {
    const hasManagedMedia = Boolean(
      currentRecord?.media_bucket && currentRecord?.media_path
    );
    const hasExternalMedia = Boolean(payload.external_media_url);
    if (!hasManagedMedia && !hasExternalMedia) {
      return {
        payload: null,
        error: isCreate
          ? 'Provide an External Media URL to create this gallery item (you can replace it via Staging Media upload after saving).'
          : 'Gallery items require either a stored media asset or an External Media URL.',
      };
    }
  }

  return { payload, error: null };
}

export default function AdminContentForm({
  entityConfig,
  record = null,
  lookups = {},
  role,
  onSaved,
  onMediaUpdated,
  onCancel,
}) {
  const isCreate = !record?.id;
  const [activeRecord, setActiveRecord] = useState(record);
  const [values, setValues] = useState(() =>
    buildInitialValues(entityConfig, record, isCreate)
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const canPublish = hasDataraPermission(role, DATARA_PERMISSIONS.CONTENT_PUBLISH);
  const editorLockedExisting =
    !isCreate &&
    entityConfig.hasStatusField &&
    role === 'editor' &&
    !EDITOR_ALLOWED_STATUSES.includes(activeRecord?.status);

  const settingsReadOnly =
    entityConfig.requiresManageSettingsToWrite &&
    !hasDataraPermission(role, DATARA_PERMISSIONS.SETTINGS_MANAGE);

  const formReadOnly = editorLockedExisting || settingsReadOnly;

  const statusOptions = useMemo(() => {
    if (!canPublish) return EDITOR_ALLOWED_STATUSES;
    return entityConfig.statuses || [];
  }, [canPublish, entityConfig.statuses]);

  const setFieldValue = (name, val) => {
    setValues((prev) => ({ ...prev, [name]: val }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (formReadOnly) return;

    setErrorMessage('');
    const { payload, error } = validateAndBuildPayload(
      entityConfig,
      values,
      activeRecord,
      isCreate,
      role
    );
    if (error) {
      setErrorMessage(error);
      return;
    }

    setSubmitting(true);
    const res = isCreate
      ? await entityConfig.api.create(payload)
      : await entityConfig.api.update(activeRecord.id, payload);
    setSubmitting(false);

    if (res.error) {
      setErrorMessage(res.error.message || 'Unable to save record.');
      return;
    }

    onSaved?.(res.data, isCreate);
  };

  return (
    <div className="space-y-6">
      {formReadOnly && (
        <AdminAlert
          variant="warning"
          title="Read-Only Access"
          message={
            settingsReadOnly
              ? 'Only Admin or Super Admin roles may create or edit Site Settings.'
              : 'Editors can only modify records currently in draft or unpublished status.'
          }
        />
      )}

      {errorMessage && (
        <AdminAlert
          variant="error"
          title="Unable to Save"
          message={errorMessage}
          onDismiss={() => setErrorMessage('')}
        />
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {entityConfig.fields.map((field) => {
            const inputId = `field-${entityConfig.key}-${field.name}`;
            const isFullWidth =
              field.type === 'textarea' ||
              field.type === 'json-any' ||
              field.type === 'json-object' ||
              field.type === 'checkbox';

            if (field.type === 'checkbox') {
              return (
                <div
                  key={field.name}
                  className="sm:col-span-2 flex items-start gap-3 rounded-md border border-[#14091E]/25 bg-[#FAF7FD] px-3.5 py-2.5"
                >
                  <input
                    id={inputId}
                    type="checkbox"
                    disabled={formReadOnly}
                    checked={Boolean(values[field.name])}
                    onChange={(e) => setFieldValue(field.name, e.target.checked)}
                    className="mt-0.5 h-5 w-5 accent-[#5B1E84]"
                  />
                  <label htmlFor={inputId} className="text-sm font-bold text-[#14091E] cursor-pointer">
                    {field.label}
                  </label>
                </div>
              );
            }

            return (
              <div key={field.name} className={isFullWidth ? 'sm:col-span-2' : ''}>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <label htmlFor={inputId} className="text-xs font-bold uppercase tracking-wide text-[#14091E]">
                    {field.label}
                    {field.required && <span className="ml-1 text-[#C41264]">*</span>}
                  </label>
                  {field.type === 'slug' && field.slugSource && !formReadOnly && (
                    <button
                      type="button"
                      onClick={() =>
                        setFieldValue(field.name, slugifyText(values[field.slugSource] || ''))
                      }
                      className="inline-flex items-center gap-1 rounded border border-[#14091E] bg-[#F5E11B] px-2 py-0.5 text-[11px] font-bold text-[#14091E]"
                    >
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Generate
                    </button>
                  )}
                </div>

                {field.type === 'textarea' ? (
                  <textarea
                    id={inputId}
                    rows={field.rows || 3}
                    disabled={formReadOnly}
                    required={field.required}
                    value={values[field.name] ?? ''}
                    onChange={(e) => setFieldValue(field.name, e.target.value)}
                    className="datara-admin-textarea"
                  />
                ) : field.type === 'json-any' || field.type === 'json-object' ? (
                  <textarea
                    id={inputId}
                    rows={5}
                    disabled={formReadOnly}
                    spellCheck={false}
                    value={values[field.name] ?? ''}
                    onChange={(e) => setFieldValue(field.name, e.target.value)}
                    className="datara-admin-textarea font-mono text-xs"
                  />
                ) : field.type === 'status' ? (
                  <select
                    id={inputId}
                    disabled={formReadOnly}
                    value={values[field.name] ?? 'draft'}
                    onChange={(e) => setFieldValue(field.name, e.target.value)}
                    className="datara-admin-select"
                  >
                    {statusOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {prettifyEnum(opt)}
                      </option>
                    ))}
                  </select>
                ) : field.type === 'select' ? (
                  <select
                    id={inputId}
                    disabled={formReadOnly}
                    value={values[field.name] ?? ''}
                    onChange={(e) => setFieldValue(field.name, e.target.value)}
                    className="datara-admin-select"
                  >
                    {!field.required && <option value="">None</option>}
                    {field.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {prettifyEnum(opt)}
                      </option>
                    ))}
                  </select>
                ) : field.type === 'lookup-event' ? (
                  <select
                    id={inputId}
                    disabled={formReadOnly}
                    value={values[field.name] ?? ''}
                    onChange={(e) => setFieldValue(field.name, e.target.value)}
                    className="datara-admin-select"
                  >
                    <option value="">Standalone / Unlinked</option>
                    {(lookups.events || []).map((ev) => (
                      <option key={ev.id} value={ev.id}>
                        {ev.title} ({ev.status})
                      </option>
                    ))}
                  </select>
                ) : field.type === 'lookup-award-category' ? (
                  <select
                    id={inputId}
                    disabled={formReadOnly}
                    required={field.required}
                    value={values[field.name] ?? ''}
                    onChange={(e) => setFieldValue(field.name, e.target.value)}
                    className="datara-admin-select"
                  >
                    <option value="">Select award category...</option>
                    {(lookups.awardCategories || []).map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name} ({cat.status})
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={inputId}
                    type={
                      field.type === 'datetime-ist'
                        ? 'datetime-local'
                        : field.type === 'number'
                        ? 'number'
                        : field.type === 'url'
                        ? 'url'
                        : 'text'
                    }
                    disabled={formReadOnly}
                    required={field.required}
                    maxLength={field.maxLength}
                    autoCorrect={field.type === 'slug' || field.type === 'url' ? 'off' : undefined}
                    autoCapitalize={field.type === 'slug' || field.type === 'url' ? 'none' : undefined}
                    spellCheck={field.type === 'slug' || field.type === 'url' ? false : undefined}
                    value={values[field.name] ?? ''}
                    onChange={(e) => setFieldValue(field.name, e.target.value)}
                    className="datara-admin-input"
                  />
                )}

                {field.help && <p className="mt-1 text-[11px] text-[#574864]">{field.help}</p>}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t-2 border-[#EAE5F0] pt-4">
          <button
            type="button"
            disabled={submitting}
            onClick={onCancel}
            className="inline-flex min-h-[44px] items-center justify-center rounded border-2 border-[#14091E] bg-white px-5 py-2 text-sm font-bold text-[#14091E] hover:bg-[#EAE5F0]"
          >
            {formReadOnly ? 'Close' : 'Cancel'}
          </button>
          {!formReadOnly && (
            <button
              type="submit"
              disabled={submitting}
              className="datara-mono-label inline-flex min-h-[44px] items-center justify-center rounded border-2 border-[#14091E] bg-[#F5E11B] px-5 py-2 text-sm font-extrabold uppercase tracking-wider text-[#14091E] shadow-[3px_3px_0_#14091E] hover:bg-[#E61C7A] hover:text-white disabled:opacity-50"
            >
              {submitting ? 'Saving...' : isCreate ? `Create ${entityConfig.singular}` : 'Save Changes'}
            </button>
          )}
        </div>
      </form>

      {(entityConfig.mediaSlots || []).length > 0 && (
        <div className="space-y-3 border-t-2 border-[#14091E] pt-5">
          <h3 className="datara-heading text-sm font-extrabold uppercase tracking-wider text-[#5B1E84]">
            Managed Media Assets
          </h3>
          {entityConfig.mediaSlots.map((slotCfg) => (
            <MediaSlotManager
              key={slotCfg.slot}
              entityType={slotCfg.entityType}
              entityId={activeRecord?.id}
              slot={slotCfg.slot}
              label={slotCfg.label}
              bucketColumn={slotCfg.bucketCol}
              pathColumn={slotCfg.pathCol}
              externalUrlColumn={slotCfg.externalCol}
              record={activeRecord}
              role={role}
              onUpdated={(updatedRow) => {
                if (updatedRow) {
                  setActiveRecord(updatedRow);
                }
                onMediaUpdated?.(updatedRow);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
