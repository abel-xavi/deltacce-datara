import "@supabase/functions-js/edge-runtime.d.ts";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const MAX_MEDIA_BYTES = 52428800; // 50 MiB (matches bucket limit)
const MAX_JSON_BODY_BYTES = 16 * 1024;
const MULTIPART_OVERHEAD_BYTES = 256 * 1024;
const PUBLIC_MEDIA_BUCKET = "datara-public-media";
const PRIVATE_STAGING_BUCKET = "datara-private-staging";
const ALLOWED_ROLES = new Set(["super_admin", "admin", "editor"]);
const EDITOR_MUTABLE_STATUSES = new Set(["draft", "unpublished"]);
const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

interface SlotMeta {
  bucketCol: string;
  pathCol: string;
  updateFileMeta?: boolean;
}

interface EntityMeta {
  canonical: string;
  table: string;
  pathSegment: string;
  slots: Record<string, SlotMeta>;
}

const ENTITY_CONFIG: Record<string, EntityMeta> = {
  event: {
    canonical: "event",
    table: "datara_events",
    pathSegment: "events",
    slots: {
      poster: { bucketCol: "poster_bucket", pathCol: "poster_path" },
    },
  },
  announcement: {
    canonical: "announcement",
    table: "datara_announcements",
    pathSegment: "announcements",
    slots: {
      media: { bucketCol: "media_bucket", pathCol: "media_path" },
      attachment: {
        bucketCol: "attachment_bucket",
        pathCol: "attachment_path",
      },
    },
  },
  partner: {
    canonical: "partner",
    table: "datara_partners",
    pathSegment: "partners",
    slots: {
      logo: { bucketCol: "logo_bucket", pathCol: "logo_path" },
    },
  },
  gallery: {
    canonical: "gallery",
    table: "datara_gallery",
    pathSegment: "gallery",
    slots: {
      media: {
        bucketCol: "media_bucket",
        pathCol: "media_path",
        updateFileMeta: true,
      },
      thumbnail: {
        bucketCol: "thumbnail_bucket",
        pathCol: "thumbnail_path",
        updateFileMeta: false,
      },
    },
  },
  award_category: {
    canonical: "award_category",
    table: "datara_award_categories",
    pathSegment: "award-categories",
    slots: {
      badge: { bucketCol: "badge_bucket", pathCol: "badge_path" },
    },
  },
  awardee: {
    canonical: "awardee",
    table: "datara_awardees",
    pathSegment: "awardees",
    slots: {
      photo: { bucketCol: "photo_bucket", pathCol: "photo_path" },
    },
  },
  artist: {
    canonical: "artist",
    table: "datara_artists",
    pathSegment: "artists",
    slots: {
      photo: { bucketCol: "photo_bucket", pathCol: "photo_path" },
      banner: { bucketCol: "banner_bucket", pathCol: "banner_path" },
    },
  },
};

const ENTITY_ALIASES: Record<string, string> = {
  event: "event",
  events: "event",
  datara_events: "event",
  announcement: "announcement",
  announcements: "announcement",
  datara_announcements: "announcement",
  partner: "partner",
  partners: "partner",
  datara_partners: "partner",
  gallery: "gallery",
  datara_gallery: "gallery",
  award_category: "award_category",
  award_categories: "award_category",
  datara_award_categories: "award_category",
  awardee: "awardee",
  awardees: "awardee",
  datara_awardees: "awardee",
  artist: "artist",
  artists: "artist",
  datara_artists: "artist",
};

interface MediaTypeSpec {
  mime: string;
  canonicalExt: string;
  extensions: Set<string>;
}

const ALLOWED_MEDIA_SPECS: Record<string, MediaTypeSpec> = {
  "image/jpeg": {
    mime: "image/jpeg",
    canonicalExt: "jpg",
    extensions: new Set(["jpg", "jpeg"]),
  },
  "image/png": {
    mime: "image/png",
    canonicalExt: "png",
    extensions: new Set(["png"]),
  },
  "image/webp": {
    mime: "image/webp",
    canonicalExt: "webp",
    extensions: new Set(["webp"]),
  },
  "video/mp4": {
    mime: "video/mp4",
    canonicalExt: "mp4",
    extensions: new Set(["mp4"]),
  },
  "video/webm": {
    mime: "video/webm",
    canonicalExt: "webm",
    extensions: new Set(["webm"]),
  },
  "application/pdf": {
    mime: "application/pdf",
    canonicalExt: "pdf",
    extensions: new Set(["pdf"]),
  },
};

const MP4_MAJOR_BRANDS = new Set([
  "isom",
  "iso2",
  "iso5",
  "iso6",
  "mp41",
  "mp42",
  "avc1",
  "m4v ",
  "dash",
  "mp4 ",
]);

function parseAllowedOrigins(rawOrigins: string | undefined): Set<string> {
  const allowed = new Set<string>();
  if (!rawOrigins) return allowed;
  for (const part of rawOrigins.split(",")) {
    const candidate = part.trim();
    if (!candidate || candidate === "*") continue;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        allowed.add(parsed.origin);
      }
    } catch {
      // Ignore invalid origin entries
    }
  }
  return allowed;
}

function buildCorsHeaders(allowedOrigin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    Vary: "Origin",
    "Access-Control-Allow-Methods": "POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type",
    "Cache-Control": "no-store",
  };
  if (allowedOrigin) {
    headers["Access-Control-Allow-Origin"] = allowedOrigin;
  }
  return headers;
}

function jsonResponse(
  status: number,
  body: Record<string, unknown>,
  corsHeaders: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}

function resolveServiceCredential(): string {
  const secretKeysRaw = Deno.env.get("SUPABASE_SECRET_KEYS")?.trim();
  if (secretKeysRaw) {
    try {
      const parsed = JSON.parse(secretKeysRaw);
      if (parsed && typeof parsed === "object" && typeof parsed.default === "string") {
        const trimmedDefault = parsed.default.trim();
        if (trimmedDefault) return trimmedDefault;
      }
      if (Array.isArray(parsed) && typeof parsed[0] === "string" && parsed[0].trim()) {
        return parsed[0].trim();
      }
    } catch {
      const firstKey = secretKeysRaw.split(",")[0]?.trim();
      if (firstKey) return firstKey;
    }
  }
  return (
    Deno.env.get("SUPABASE_SECRET_KEY")?.trim() ||
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")?.trim() ||
    Deno.env.get("SUPABASE_INTERNAL_SECRET_KEY")?.trim() ||
    ""
  );
}

function resolveEntityAndSlot(
  rawEntityType: unknown,
  rawSlot: unknown
): { entity: EntityMeta; slotName: string; slotMeta: SlotMeta } | null {
  if (typeof rawEntityType !== "string" || typeof rawSlot !== "string") {
    return null;
  }
  const canonical = ENTITY_ALIASES[rawEntityType.trim().toLowerCase()];
  if (!canonical) return null;
  const entity = ENTITY_CONFIG[canonical];
  const slotKey = rawSlot.trim().toLowerCase();
  const slotMeta = entity.slots[slotKey];
  if (!slotMeta) return null;
  return { entity, slotName: slotKey, slotMeta };
}

function isSafeEntityStoragePath(
  path: unknown,
  entity: EntityMeta,
  entityId: string
): path is string {
  if (typeof path !== "string") return false;
  const trimmed = path.trim();
  if (!trimmed || trimmed !== path) return false;
  if (
    trimmed.startsWith("/") ||
    trimmed.includes("..") ||
    trimmed.includes("\\") ||
    trimmed.includes("\0")
  ) {
    return false;
  }
  const expectedPrefix = `${entity.pathSegment}/${entityId}/`;
  return trimmed.startsWith(expectedPrefix);
}

function asciiAt(bytes: Uint8Array, start: number, len: number): string {
  if (bytes.length < start + len) return "";
  let out = "";
  for (let i = start; i < start + len; i++) {
    out += String.fromCharCode(bytes[i]);
  }
  return out;
}

function looksLikeSvgOrMarkup(bytes: Uint8Array): boolean {
  const head = new TextDecoder("utf-8", { fatal: false })
    .decode(bytes.subarray(0, Math.min(bytes.length, 512)))
    .trimStart()
    .toLowerCase();
  return (
    head.startsWith("<svg") ||
    head.startsWith("<?xml") ||
    head.startsWith("<!doctype svg") ||
    head.startsWith("<!doctype html") ||
    head.startsWith("<html") ||
    head.startsWith("<script")
  );
}

export function detectMediaSignature(bytes: Uint8Array): string | null {
  if (bytes.length < 4 || looksLikeSvgOrMarkup(bytes)) {
    return null;
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }

  // WebP: RIFF....WEBP
  if (
    bytes.length >= 12 &&
    asciiAt(bytes, 0, 4) === "RIFF" &&
    asciiAt(bytes, 8, 4) === "WEBP"
  ) {
    return "image/webp";
  }

  // PDF: %PDF-
  if (bytes.length >= 5 && asciiAt(bytes, 0, 5) === "%PDF-") {
    return "application/pdf";
  }

  // MP4: ISO BMFF `ftyp` at offset 4 with recognized MP4 major brand
  if (bytes.length >= 12 && asciiAt(bytes, 4, 4) === "ftyp") {
    const brand = asciiAt(bytes, 8, 4).toLowerCase();
    if (MP4_MAJOR_BRANDS.has(brand)) {
      return "video/mp4";
    }
  }

  // WebM: EBML header 1A 45 DF A3 containing `webm` DocType within header
  if (
    bytes[0] === 0x1a &&
    bytes[1] === 0x45 &&
    bytes[2] === 0xdf &&
    bytes[3] === 0xa3
  ) {
    const headerSlice = asciiAt(bytes, 4, Math.min(bytes.length - 4, 64)).toLowerCase();
    if (headerSlice.includes("webm")) {
      return "video/webm";
    }
  }

  return null;
}

function extractLowerExtension(fileName: string): string {
  const base = fileName.trim().split(/[/\\]/).pop() || "";
  const dotIdx = base.lastIndexOf(".");
  if (dotIdx <= 0 || dotIdx === base.length - 1) return "";
  return base.slice(dotIdx + 1).toLowerCase();
}

async function authenticateCaller(
  req: Request,
  supabaseAdmin: SupabaseClient
): Promise<
  | {
      ok: true;
      userId: string;
      role: "super_admin" | "admin" | "editor";
    }
  | { ok: false; status: number; code: string; message: string }
> {
  const authHeader = req.headers.get("authorization") || "";
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  if (!match || !match[1]) {
    return {
      ok: false,
      status: 401,
      code: "AUTH_REQUIRED",
      message: "Missing or invalid authorization token.",
    };
  }

  const jwt = match[1].trim();
  const { data: userData, error: userError } = await supabaseAdmin.auth.getUser(
    jwt
  );
  if (userError || !userData?.user?.id) {
    return {
      ok: false,
      status: 401,
      code: "INVALID_TOKEN",
      message: "Authentication session is invalid or expired.",
    };
  }

  const userId = userData.user.id;
  const { data: adminRow, error: adminError } = await supabaseAdmin
    .from("datara_admins")
    .select("user_id, role, is_active")
    .eq("user_id", userId)
    .maybeSingle();

  if (adminError) {
    console.error(`[manage-datara-media] admin lookup error code=${adminError.code || "unknown"}`);
    return {
      ok: false,
      status: 500,
      code: "ADMIN_VERIFICATION_FAILED",
      message: "Unable to verify administrator privileges.",
    };
  }

  if (
    !adminRow ||
    adminRow.is_active !== true ||
    !ALLOWED_ROLES.has(adminRow.role)
  ) {
    return {
      ok: false,
      status: 403,
      code: "FORBIDDEN",
      message: "You do not have active DATARA media permissions.",
    };
  }

  return {
    ok: true,
    userId,
    role: adminRow.role as "super_admin" | "admin" | "editor",
  };
}

async function inspectStorageObjectReferences(
  supabaseAdmin: SupabaseClient,
  bucket: string,
  path: string,
  excludeEntityTable: string,
  excludeRecordId: string
): Promise<{
  publishedRefCount: number;
  otherRefCount: number;
  error: Error | null;
}> {
  let publishedRefCount = 0;
  let otherRefCount = 0;

  for (const entityMeta of Object.values(ENTITY_CONFIG)) {
    const slotList = Object.values(entityMeta.slots);
    const cols = ["id", "status"];
    const orParts: string[] = [];

    for (const s of slotList) {
      cols.push(s.bucketCol, s.pathCol);
      const safeEscaped = path.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
      orParts.push(`and(${s.bucketCol}.eq.${bucket},${s.pathCol}.eq."${safeEscaped}")`);
    }

    const { data, error } = await supabaseAdmin
      .from(entityMeta.table)
      .select(cols.join(", "))
      .or(orParts.join(","));

    if (error) {
      return {
        publishedRefCount: 0,
        otherRefCount: 0,
        error: new Error(error.message || "Reference lookup failed."),
      };
    }

    for (const row of (data || []) as Array<Record<string, unknown>>) {
      const rowId = String(row.id || "");
      const isSelf = entityMeta.table === excludeEntityTable && rowId === excludeRecordId;
      if (isSelf) continue;

      otherRefCount++;
      if (row.status === "published") {
        publishedRefCount++;
      }
    }
  }

  return { publishedRefCount, otherRefCount, error: null };
}

async function cleanupStorageBestEffort(
  supabaseAdmin: SupabaseClient,
  bucket: string,
  path: string
): Promise<boolean> {
  try {
    const { error } = await supabaseAdmin.storage.from(bucket).remove([path]);
    return !error;
  } catch {
    return false;
  }
}

async function handleUpload({
  formData,
  caller,
  supabaseAdmin,
  corsHeaders,
}: {
  formData: FormData;
  caller: { userId: string; role: "super_admin" | "admin" | "editor" };
  supabaseAdmin: SupabaseClient;
  corsHeaders: Record<string, string>;
}): Promise<Response> {
  if (formData.has("bucket") || formData.has("path") || formData.has("storagePath")) {
    return jsonResponse(
      400,
      {
        error: "Target storage bucket and path cannot be supplied by clients.",
        code: "INVALID_REQUEST",
      },
      corsHeaders
    );
  }

  const rawEntityType = formData.get("entityType") ?? formData.get("entity_type");
  const rawEntityId = formData.get("entityId") ?? formData.get("entity_id");
  const rawSlot = formData.get("slot");
  const fileValue = formData.get("file");

  const resolved = resolveEntityAndSlot(rawEntityType, rawSlot);
  if (!resolved) {
    return jsonResponse(
      400,
      { error: "Invalid DATARA entityType or media slot.", code: "VALIDATION_ERROR" },
      corsHeaders
    );
  }

  if (typeof rawEntityId !== "string" || !UUID_REGEX.test(rawEntityId.trim())) {
    return jsonResponse(
      400,
      { error: "entityId must be a valid UUID.", code: "VALIDATION_ERROR" },
      corsHeaders
    );
  }
  const entityId = rawEntityId.trim().toLowerCase();

  if (!(fileValue instanceof File)) {
    return jsonResponse(
      400,
      { error: "A valid file field is required.", code: "VALIDATION_ERROR" },
      corsHeaders
    );
  }

  if (fileValue.size <= 0) {
    return jsonResponse(
      400,
      { error: "Uploaded file must not be empty.", code: "VALIDATION_ERROR" },
      corsHeaders
    );
  }

  if (fileValue.size > MAX_MEDIA_BYTES) {
    return jsonResponse(
      413,
      {
        error: "File exceeds maximum allowed size of 50 MB.",
        code: "FILE_TOO_LARGE",
      },
      corsHeaders
    );
  }

  const declaredMime = (fileValue.type || "").split(";")[0].trim().toLowerCase();
  const mimeSpec = ALLOWED_MEDIA_SPECS[declaredMime];
  if (!mimeSpec) {
    return jsonResponse(
      400,
      {
        error:
          "Unsupported media type. Only JPEG, PNG, WebP, MP4, WebM, and PDF are allowed.",
        code: "UNSUPPORTED_MEDIA_TYPE",
      },
      corsHeaders
    );
  }

  const ext = extractLowerExtension(fileValue.name || "");
  if (!ext || !mimeSpec.extensions.has(ext)) {
    return jsonResponse(
      400,
      {
        error: "File extension does not match the declared media type.",
        code: "EXTENSION_MIME_MISMATCH",
      },
      corsHeaders
    );
  }

  const rawBytes = new Uint8Array(await fileValue.arrayBuffer());
  if (rawBytes.byteLength > MAX_MEDIA_BYTES) {
    return jsonResponse(
      413,
      {
        error: "File exceeds maximum allowed size of 50 MB.",
        code: "FILE_TOO_LARGE",
      },
      corsHeaders
    );
  }

  const detectedMime = detectMediaSignature(rawBytes);
  if (!detectedMime || detectedMime !== declaredMime) {
    return jsonResponse(
      400,
      {
        error:
          "File content signature does not match an allowed JPEG, PNG, WebP, MP4, WebM, or PDF file.",
        code: "SIGNATURE_MISMATCH",
      },
      corsHeaders
    );
  }

  const { entity, slotName, slotMeta } = resolved;

  const { data: existingRow, error: fetchError } = await supabaseAdmin
    .from(entity.table)
    .select(`id, status, ${slotMeta.bucketCol}, ${slotMeta.pathCol}`)
    .eq("id", entityId)
    .maybeSingle();

  if (fetchError) {
    console.error(`[manage-datara-media] fetch error code=${fetchError.code || "unknown"}`);
    return jsonResponse(
      500,
      { error: "Unable to load target DATARA record.", code: "DATABASE_ERROR" },
      corsHeaders
    );
  }

  if (!existingRow) {
    return jsonResponse(
      404,
      { error: "Target DATARA record was not found.", code: "NOT_FOUND" },
      corsHeaders
    );
  }

  const currentStatus = String(existingRow.status || "");
  if (caller.role === "editor" && !EDITOR_MUTABLE_STATUSES.has(currentStatus)) {
    return jsonResponse(
      403,
      {
        error: "Editors can only upload media to draft or unpublished records.",
        code: "FORBIDDEN_RECORD_STATUS",
      },
      corsHeaders
    );
  }

  if (currentStatus === "published") {
    return jsonResponse(
      409,
      {
        error:
          "Published records cannot reference private staging media. Unpublish the record before uploading replacement staging media.",
        code: "PUBLISHED_RECORD_CONFLICT",
      },
      corsHeaders
    );
  }

  const previousBucket = existingRow[slotMeta.bucketCol] as string | null;
  const previousPath = existingRow[slotMeta.pathCol] as string | null;

  const objectPath = `${entity.pathSegment}/${entityId}/${slotName}/${crypto.randomUUID()}.${mimeSpec.canonicalExt}`;

  const { error: uploadError } = await supabaseAdmin.storage
    .from(PRIVATE_STAGING_BUCKET)
    .upload(objectPath, rawBytes, {
      contentType: mimeSpec.mime,
      upsert: false,
    });

  if (uploadError) {
    console.error(`[manage-datara-media] storage upload error=${uploadError.message}`);
    return jsonResponse(
      500,
      { error: "Failed to store uploaded file in staging.", code: "STORAGE_ERROR" },
      corsHeaders
    );
  }

  const updatePayload: Record<string, unknown> = {
    [slotMeta.bucketCol]: PRIVATE_STAGING_BUCKET,
    [slotMeta.pathCol]: objectPath,
    updated_by: caller.userId,
  };
  if (slotMeta.updateFileMeta) {
    updatePayload.mime_type = mimeSpec.mime;
    updatePayload.file_size_bytes = rawBytes.byteLength;
  }

  const { data: updatedRow, error: updateError } = await supabaseAdmin
    .from(entity.table)
    .update(updatePayload)
    .eq("id", entityId)
    .select(`id, status, ${slotMeta.bucketCol}, ${slotMeta.pathCol}`)
    .maybeSingle();

  if (updateError || !updatedRow) {
    await cleanupStorageBestEffort(supabaseAdmin, PRIVATE_STAGING_BUCKET, objectPath);
    console.error(
      `[manage-datara-media] upload metadata update failed code=${updateError?.code || "no_row"}`
    );
    return jsonResponse(
      updateError?.code === "23514" ? 409 : 500,
      {
        error:
          updateError?.message ||
          "Failed to update database metadata; uploaded staging file was rolled back.",
        code: "METADATA_UPDATE_FAILED",
      },
      corsHeaders
    );
  }

  // Clean up unreferenced replaced staging object best-effort (never remove public objects on upload)
  if (
    previousBucket === PRIVATE_STAGING_BUCKET &&
    isSafeEntityStoragePath(previousPath, entity, entityId) &&
    previousPath !== objectPath
  ) {
    const refs = await inspectStorageObjectReferences(
      supabaseAdmin,
      PRIVATE_STAGING_BUCKET,
      previousPath,
      entity.table,
      entityId
    );
    if (!refs.error && refs.otherRefCount === 0) {
      await cleanupStorageBestEffort(supabaseAdmin, PRIVATE_STAGING_BUCKET, previousPath);
    }
  }

  console.info(
    `[manage-datara-media] upload entity=${entity.canonical} slot=${slotName} mime=${mimeSpec.mime}`
  );
  return jsonResponse(
    200,
    {
      ok: true,
      action: "upload",
      entityType: entity.canonical,
      entityId,
      slot: slotName,
      bucket: PRIVATE_STAGING_BUCKET,
      path: objectPath,
      mimeType: mimeSpec.mime,
      fileSizeBytes: rawBytes.byteLength,
      publicUrl: null,
      record: updatedRow,
    },
    corsHeaders
  );
}

export async function promoteEntitySlotMedia({
  entity,
  slotName,
  slotMeta,
  entityId,
  actorUserId,
  supabaseAdmin,
}: {
  entity: EntityMeta;
  slotName: string;
  slotMeta: SlotMeta;
  entityId: string;
  actorUserId: string;
  supabaseAdmin: SupabaseClient;
}): Promise<{ status: number; body: Record<string, unknown> }> {
  const { data: existingRow, error: fetchError } = await supabaseAdmin
    .from(entity.table)
    .select(`id, status, ${slotMeta.bucketCol}, ${slotMeta.pathCol}`)
    .eq("id", entityId)
    .maybeSingle();

  if (fetchError) {
    return {
      status: 500,
      body: { error: "Unable to load target DATARA record.", code: "DATABASE_ERROR" },
    };
  }
  if (!existingRow) {
    return {
      status: 404,
      body: { error: "Target DATARA record was not found.", code: "NOT_FOUND" },
    };
  }

  const currentBucket = existingRow[slotMeta.bucketCol];
  const currentPath = existingRow[slotMeta.pathCol];

  if (currentBucket !== PRIVATE_STAGING_BUCKET || !currentPath) {
    return {
      status: 400,
      body: {
        error: "This slot does not currently reference private staging media.",
        code: "NOT_IN_STAGING",
      },
    };
  }

  if (!isSafeEntityStoragePath(currentPath, entity, entityId)) {
    return {
      status: 400,
      body: {
        error: "Staging media path does not match valid entity ownership.",
        code: "INVALID_STORAGE_OWNERSHIP",
      },
    };
  }

  const { data: downloadedBlob, error: downloadError } =
    await supabaseAdmin.storage
      .from(PRIVATE_STAGING_BUCKET)
      .download(currentPath);

  if (downloadError || !downloadedBlob) {
    return {
      status: 404,
      body: {
        error: "Source staging object does not exist or could not be read.",
        code: "STAGING_OBJECT_MISSING",
      },
    };
  }

  const bytes = new Uint8Array(await downloadedBlob.arrayBuffer());
  const detectedMime = detectMediaSignature(bytes);
  const spec = detectedMime ? ALLOWED_MEDIA_SPECS[detectedMime] : null;
  if (!spec || bytes.byteLength > MAX_MEDIA_BYTES) {
    return {
      status: 400,
      body: {
        error: "Staging object failed signature or size validation.",
        code: "INVALID_STAGING_OBJECT",
      },
    };
  }

  const destPath = `${entity.pathSegment}/${entityId}/${slotName}/${crypto.randomUUID()}.${spec.canonicalExt}`;

  const { error: publicUploadError } = await supabaseAdmin.storage
    .from(PUBLIC_MEDIA_BUCKET)
    .upload(destPath, bytes, {
      contentType: spec.mime,
      upsert: false,
    });

  if (publicUploadError) {
    return {
      status: 500,
      body: {
        error: "Failed to copy staging media into public bucket.",
        code: "STORAGE_COPY_FAILED",
      },
    };
  }

  const { data: updatedRow, error: updateError } = await supabaseAdmin
    .from(entity.table)
    .update({
      [slotMeta.bucketCol]: PUBLIC_MEDIA_BUCKET,
      [slotMeta.pathCol]: destPath,
      updated_by: actorUserId,
    })
    .eq("id", entityId)
    .select(`id, status, ${slotMeta.bucketCol}, ${slotMeta.pathCol}`)
    .maybeSingle();

  if (updateError || !updatedRow) {
    await cleanupStorageBestEffort(supabaseAdmin, PUBLIC_MEDIA_BUCKET, destPath);
    return {
      status: 500,
      body: {
        error: "Failed to update database metadata; public copy was rolled back.",
        code: "METADATA_UPDATE_FAILED",
      },
    };
  }

  let stagingRemoved = false;
  const refs = await inspectStorageObjectReferences(
    supabaseAdmin,
    PRIVATE_STAGING_BUCKET,
    currentPath,
    entity.table,
    entityId
  );
  if (!refs.error && refs.otherRefCount === 0) {
    stagingRemoved = await cleanupStorageBestEffort(
      supabaseAdmin,
      PRIVATE_STAGING_BUCKET,
      currentPath
    );
  }

  const { data: pubData } = supabaseAdmin.storage
    .from(PUBLIC_MEDIA_BUCKET)
    .getPublicUrl(destPath);

  let publicUrl: string | null = pubData?.publicUrl || null;
  const publicBaseOverride = (
    Deno.env.get("DATARA_PUBLIC_SUPABASE_URL") || ""
  ).trim();
  if (publicUrl && publicBaseOverride) {
    try {
      const overrideOrigin = new URL(publicBaseOverride).origin;
      const parsedPub = new URL(publicUrl);
      publicUrl = `${overrideOrigin}${parsedPub.pathname}${parsedPub.search}`;
    } catch {
      // Keep original URL if override is malformed
    }
  }

  return {
    status: 200,
    body: {
      ok: true,
      action: "promote",
      entityType: entity.canonical,
      entityId,
      slot: slotName,
      bucket: PUBLIC_MEDIA_BUCKET,
      path: destPath,
      publicUrl,
      stagingRemoved,
      record: updatedRow,
    },
  };
}

async function handlePromote({
  body,
  caller,
  supabaseAdmin,
  corsHeaders,
}: {
  body: Record<string, unknown>;
  caller: { userId: string; role: "super_admin" | "admin" | "editor" };
  supabaseAdmin: SupabaseClient;
  corsHeaders: Record<string, string>;
}): Promise<Response> {
  if (caller.role !== "admin" && caller.role !== "super_admin") {
    return jsonResponse(
      403,
      {
        error: "Only DATARA admins or super admins may promote staging media.",
        code: "FORBIDDEN",
      },
      corsHeaders
    );
  }

  if ("bucket" in body || "path" in body || "storagePath" in body) {
    return jsonResponse(
      400,
      {
        error: "Arbitrary storage bucket or path parameters are not permitted.",
        code: "INVALID_REQUEST",
      },
      corsHeaders
    );
  }

  const resolved = resolveEntityAndSlot(
    body.entityType ?? body.entity_type,
    body.slot
  );
  const rawEntityId = body.entityId ?? body.entity_id;

  if (!resolved || typeof rawEntityId !== "string" || !UUID_REGEX.test(rawEntityId.trim())) {
    return jsonResponse(
      400,
      {
        error: "Valid entityType, entityId (UUID), and slot are required.",
        code: "VALIDATION_ERROR",
      },
      corsHeaders
    );
  }

  const result = await promoteEntitySlotMedia({
    entity: resolved.entity,
    slotName: resolved.slotName,
    slotMeta: resolved.slotMeta,
    entityId: rawEntityId.trim().toLowerCase(),
    actorUserId: caller.userId,
    supabaseAdmin,
  });

  if (result.status === 200) {
    console.info(
      `[manage-datara-media] promote entity=${resolved.entity.canonical} slot=${resolved.slotName}`
    );
  }
  return jsonResponse(result.status, result.body, corsHeaders);
}

async function handleDelete({
  body,
  caller,
  supabaseAdmin,
  corsHeaders,
}: {
  body: Record<string, unknown>;
  caller: { userId: string; role: "super_admin" | "admin" | "editor" };
  supabaseAdmin: SupabaseClient;
  corsHeaders: Record<string, string>;
}): Promise<Response> {
  if (caller.role !== "admin" && caller.role !== "super_admin") {
    return jsonResponse(
      403,
      {
        error: "Only DATARA admins or super admins may delete media.",
        code: "FORBIDDEN",
      },
      corsHeaders
    );
  }

  if ("bucket" in body || "path" in body || "storagePath" in body) {
    return jsonResponse(
      400,
      {
        error: "Arbitrary storage bucket or path deletion is not permitted.",
        code: "INVALID_REQUEST",
      },
      corsHeaders
    );
  }

  const resolved = resolveEntityAndSlot(
    body.entityType ?? body.entity_type,
    body.slot
  );
  const rawEntityId = body.entityId ?? body.entity_id;

  if (!resolved || typeof rawEntityId !== "string" || !UUID_REGEX.test(rawEntityId.trim())) {
    return jsonResponse(
      400,
      {
        error: "Valid entityType, entityId (UUID), and slot are required.",
        code: "VALIDATION_ERROR",
      },
      corsHeaders
    );
  }

  const entityId = rawEntityId.trim().toLowerCase();
  const { entity, slotName, slotMeta } = resolved;

  const { data: existingRow, error: fetchError } = await supabaseAdmin
    .from(entity.table)
    .select(`id, status, ${slotMeta.bucketCol}, ${slotMeta.pathCol}`)
    .eq("id", entityId)
    .maybeSingle();

  if (fetchError) {
    return jsonResponse(
      500,
      { error: "Unable to load target DATARA record.", code: "DATABASE_ERROR" },
      corsHeaders
    );
  }

  if (!existingRow) {
    return jsonResponse(
      404,
      { error: "Target DATARA record was not found.", code: "NOT_FOUND" },
      corsHeaders
    );
  }

  const currentBucket = existingRow[slotMeta.bucketCol];
  const currentPath = existingRow[slotMeta.pathCol];

  if (!currentBucket || !currentPath) {
    return jsonResponse(
      404,
      { error: "No stored media is attached to this slot.", code: "NO_MEDIA" },
      corsHeaders
    );
  }

  if (
    currentBucket !== PRIVATE_STAGING_BUCKET &&
    currentBucket !== PUBLIC_MEDIA_BUCKET
  ) {
    return jsonResponse(
      400,
      {
        error: "Refusing deletion for non-DATARA storage bucket reference.",
        code: "INVALID_BUCKET",
      },
      corsHeaders
    );
  }

  if (!isSafeEntityStoragePath(currentPath, entity, entityId)) {
    return jsonResponse(
      400,
      {
        error: "Stored media path does not match expected entity ownership.",
        code: "INVALID_STORAGE_OWNERSHIP",
      },
      corsHeaders
    );
  }

  if (existingRow.status === "published") {
    return jsonResponse(
      409,
      {
        error:
          "Cannot delete media referenced by published content. Unpublish or replace the media first.",
        code: "PUBLISHED_MEDIA_PROTECTED",
      },
      corsHeaders
    );
  }

  const refs = await inspectStorageObjectReferences(
    supabaseAdmin,
    currentBucket,
    currentPath,
    entity.table,
    entityId
  );

  if (refs.error) {
    return jsonResponse(
      500,
      { error: "Failed to verify media references.", code: "REFERENCE_CHECK_FAILED" },
      corsHeaders
    );
  }

  if (refs.publishedRefCount > 0) {
    return jsonResponse(
      409,
      {
        error:
          "Cannot delete media still referenced by published content elsewhere.",
        code: "PUBLISHED_MEDIA_PROTECTED",
      },
      corsHeaders
    );
  }

  const { data: updatedRow, error: clearError } = await supabaseAdmin
    .from(entity.table)
    .update({
      [slotMeta.bucketCol]: null,
      [slotMeta.pathCol]: null,
      updated_by: caller.userId,
    })
    .eq("id", entityId)
    .select(`id, status, ${slotMeta.bucketCol}, ${slotMeta.pathCol}`)
    .maybeSingle();

  if (clearError || !updatedRow) {
    return jsonResponse(
      clearError?.code === "23514" ? 409 : 500,
      {
        error:
          clearError?.code === "23514"
            ? "Cannot clear required media slot without an external fallback or deleting the record."
            : "Failed to clear media metadata; storage object was preserved.",
        code: "METADATA_UPDATE_FAILED",
      },
      corsHeaders
    );
  }

  let deletedFromStorage = false;
  let storagePreservedReason: string | null = null;
  if (refs.otherRefCount > 0) {
    storagePreservedReason = "shared_reference_preserved";
  } else {
    deletedFromStorage = await cleanupStorageBestEffort(
      supabaseAdmin,
      currentBucket,
      currentPath
    );
    if (!deletedFromStorage) {
      return jsonResponse(
        500,
        {
          error:
            "Metadata was cleared, but storage object removal failed; manual cleanup may be needed.",
          code: "STORAGE_DELETE_FAILED",
        },
        corsHeaders
      );
    }
  }

  console.info(
    `[manage-datara-media] delete entity=${entity.canonical} slot=${slotName} removed=${deletedFromStorage}`
  );
  return jsonResponse(
    200,
    {
      ok: true,
      action: "delete",
      entityType: entity.canonical,
      entityId,
      slot: slotName,
      deletedFromStorage,
      preservedReason: storagePreservedReason,
      record: updatedRow,
    },
    corsHeaders
  );
}

Deno.serve(async (req: Request): Promise<Response> => {
  const allowedOrigins = parseAllowedOrigins(
    Deno.env.get("DATARA_ALLOWED_ORIGINS")
  );
  const requestOrigin = req.headers.get("origin");
  let corsOrigin: string | null = null;

  if (requestOrigin !== null) {
    if (!allowedOrigins.has(requestOrigin)) {
      return jsonResponse(
        403,
        { error: "Origin not allowed.", code: "ORIGIN_NOT_ALLOWED" },
        buildCorsHeaders(null)
      );
    }
    corsOrigin = requestOrigin;
  }

  const corsHeaders = buildCorsHeaders(corsOrigin);

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (req.method !== "POST" && req.method !== "DELETE") {
    return jsonResponse(
      405,
      { error: "Method not allowed.", code: "METHOD_NOT_ALLOWED" },
      { ...corsHeaders, Allow: "POST, DELETE, OPTIONS" }
    );
  }

  const supabaseUrl = (Deno.env.get("SUPABASE_URL") || "").trim();
  const serviceCredential = resolveServiceCredential();
  if (!supabaseUrl || !serviceCredential) {
    console.error("[manage-datara-media] missing server configuration");
    return jsonResponse(
      500,
      { error: "Media service unavailable.", code: "SERVICE_UNAVAILABLE" },
      corsHeaders
    );
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceCredential, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const authResult = await authenticateCaller(req, supabaseAdmin);
  if (!authResult.ok) {
    return jsonResponse(
      authResult.status,
      { error: authResult.message, code: authResult.code },
      corsHeaders
    );
  }

  const contentType = (req.headers.get("content-type") || "").toLowerCase();

  if (contentType.includes("multipart/form-data")) {
    if (req.method !== "POST") {
      return jsonResponse(
        405,
        { error: "Multipart upload requires POST.", code: "METHOD_NOT_ALLOWED" },
        corsHeaders
      );
    }

    const clHeader = req.headers.get("content-length");
    if (clHeader) {
      const declaredLen = Number(clHeader);
      if (
        !Number.isNaN(declaredLen) &&
        declaredLen > MAX_MEDIA_BYTES + MULTIPART_OVERHEAD_BYTES
      ) {
        return jsonResponse(
          413,
          {
            error: "Upload request exceeds maximum 50 MB limit.",
            code: "FILE_TOO_LARGE",
          },
          corsHeaders
        );
      }
    }

    let formData: FormData;
    try {
      formData = await req.formData();
    } catch {
      return jsonResponse(
        400,
        { error: "Malformed multipart form-data request.", code: "INVALID_MULTIPART" },
        corsHeaders
      );
    }

    const action = String(formData.get("action") || "upload").trim().toLowerCase();
    if (action !== "upload") {
      return jsonResponse(
        400,
        {
          error: "Multipart requests only support action 'upload'.",
          code: "INVALID_ACTION",
        },
        corsHeaders
      );
    }

    return handleUpload({
      formData,
      caller: authResult,
      supabaseAdmin,
      corsHeaders,
    });
  }

  if (contentType.includes("application/json")) {
    const clHeader = req.headers.get("content-length");
    if (clHeader && Number(clHeader) > MAX_JSON_BODY_BYTES) {
      return jsonResponse(
        413,
        { error: "JSON payload too large.", code: "PAYLOAD_TOO_LARGE" },
        corsHeaders
      );
    }

    let body: Record<string, unknown>;
    try {
      const rawText = await req.text();
      if (new TextEncoder().encode(rawText).byteLength > MAX_JSON_BODY_BYTES) {
        return jsonResponse(
          413,
          { error: "JSON payload too large.", code: "PAYLOAD_TOO_LARGE" },
          corsHeaders
        );
      }
      const parsed = JSON.parse(rawText);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return jsonResponse(
          400,
          { error: "Request body must be a JSON object.", code: "INVALID_JSON" },
          corsHeaders
        );
      }
      body = parsed as Record<string, unknown>;
    } catch {
      return jsonResponse(
        400,
        { error: "Malformed JSON request body.", code: "INVALID_JSON" },
        corsHeaders
      );
    }

    const action =
      req.method === "DELETE"
        ? "delete"
        : String(body.action || "").trim().toLowerCase();

    if (action === "promote") {
      return handlePromote({
        body,
        caller: authResult,
        supabaseAdmin,
        corsHeaders,
      });
    }
    if (action === "delete") {
      return handleDelete({
        body,
        caller: authResult,
        supabaseAdmin,
        corsHeaders,
      });
    }

    return jsonResponse(
      400,
      {
        error: "Unsupported JSON action. Use 'promote' or 'delete'.",
        code: "INVALID_ACTION",
      },
      corsHeaders
    );
  }

  return jsonResponse(
    415,
    {
      error: "Content-Type must be multipart/form-data or application/json.",
      code: "UNSUPPORTED_MEDIA_TYPE",
    },
    corsHeaders
  );
});
