require('dotenv').config();
const express = require('express');
const cors    = require('cors');

// ── Catch any crash that would silently kill the Vercel function ──────────────
process.on('uncaughtException',  (err) => console.error('[FATAL] uncaughtException:',  err.stack || err.message));
process.on('unhandledRejection', (r)   => console.error('[FATAL] unhandledRejection:', r?.stack   || r));

// ── Startup diagnostics ───────────────────────────────────────────────────────
console.log('[Startup] Campus Wall API initializing...');
console.log('[Startup] SUPABASE_URL set:              ', !!process.env.SUPABASE_URL);
console.log('[Startup] SUPABASE_SERVICE_ROLE_KEY set: ', !!process.env.SUPABASE_SERVICE_ROLE_KEY);
console.log('[Startup] SUPABASE_ANON_KEY set:         ', !!process.env.SUPABASE_ANON_KEY);
console.log('[Startup] FRONTEND_URL:                  ', process.env.FRONTEND_URL || '(not set)');
const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// ── Route mounting ────────────────────────────────────────────────────────────
// Each require() uses a LITERAL string path so Vercel's static bundler can
// detect and include those files. The previous safeMount(path, variable)
// pattern prevented static analysis from detecting the modules, so src/**
// was never bundled → MODULE_NOT_FOUND at runtime → "Route unavailable" 503.
// Each block has its own try-catch so one bad route never kills the others.

const _routeErrors = []; // Track which routes failed to load


try {
  app.use('/api/auth', require('../src/routes/auth'));
  console.log('[Startup] OK: /api/auth');
} catch (e) {
  console.error('[Startup] FAILED /api/auth:', e.message);
  _routeErrors.push({ route: 'auth', error: e.message });
  app.use('/api/auth', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'auth', detail: e.message }));
}

try {
  app.use('/api/admin', require('../src/routes/admin'));
  console.log('[Startup] OK: /api/admin');
} catch (e) {
  console.error('[Startup] FAILED /api/admin:', e.message);
  _routeErrors.push({ route: '/api/admin', error: e.message });
  app.use('/api/admin', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'admin', detail: e.message }));
}

try {
  app.use('/api/feed', require('../src/routes/feed'));
  console.log('[Startup] OK: /api/feed');
} catch (e) {
  console.error('[Startup] FAILED /api/feed:', e.message);
  _routeErrors.push({ route: '/api/feed', error: e.message });
  app.use('/api/feed', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'feed', detail: e.message }));
}

try {
  app.use('/api/anon', require('../src/routes/anon'));
  console.log('[Startup] OK: /api/anon');
} catch (e) {
  console.error('[Startup] FAILED /api/anon:', e.message);
  _routeErrors.push({ route: '/api/anon', error: e.message });
  app.use('/api/anon', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'anon', detail: e.message }));
}

try {
  app.use('/api/contributors', require('../src/routes/contributors'));
  console.log('[Startup] OK: /api/contributors');
} catch (e) {
  console.error('[Startup] FAILED /api/contributors:', e.message);
  _routeErrors.push({ route: '/api/contributors', error: e.message });
  app.use('/api/contributors', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'contributors', detail: e.message }));
}

try {
  app.use('/api/dm', require('../src/routes/dm'));
  console.log('[Startup] OK: /api/dm');
} catch (e) {
  console.error('[Startup] FAILED /api/dm:', e.message);
  _routeErrors.push({ route: '/api/dm', error: e.message });
  app.use('/api/dm', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'dm', detail: e.message }));
}

try {
  app.use('/api/notifications', require('../src/routes/notifications'));
  console.log('[Startup] OK: /api/notifications');
} catch (e) {
  console.error('[Startup] FAILED /api/notifications:', e.message);
  _routeErrors.push({ route: '/api/notifications', error: e.message });
  app.use('/api/notifications', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'notifications', detail: e.message }));
}

try {
  app.use('/api/push', require('../src/routes/push'));
  console.log('[Startup] OK: /api/push');
} catch (e) {
  console.error('[Startup] FAILED /api/push:', e.message);
  _routeErrors.push({ route: '/api/push', error: e.message });
  app.use('/api/push', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'push', detail: e.message }));
}

try {
  app.use('/api/profile', require('../src/routes/profile'));
  console.log('[Startup] OK: /api/profile');
} catch (e) {
  console.error('[Startup] FAILED /api/profile:', e.message);
  _routeErrors.push({ route: '/api/profile', error: e.message });
  app.use('/api/profile', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'profile', detail: e.message }));
}

try {
  app.use('/api/bookmarks', require('../src/routes/bookmarks'));
  console.log('[Startup] OK: /api/bookmarks');
} catch (e) {
  console.error('[Startup] FAILED /api/bookmarks:', e.message);
  _routeErrors.push({ route: '/api/bookmarks', error: e.message });
  app.use('/api/bookmarks', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'bookmarks', detail: e.message }));
}

try {
  app.use('/api/reports', require('../src/routes/reports'));
  console.log('[Startup] OK: /api/reports');
} catch (e) {
  console.error('[Startup] FAILED /api/reports:', e.message);
  _routeErrors.push({ route: '/api/reports', error: e.message });
  app.use('/api/reports', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'reports', detail: e.message }));
}

try {
  app.use('/api/pyq', require('../src/routes/pyq'));
  console.log('[Startup] OK: /api/pyq');
} catch (e) {
  console.error('[Startup] FAILED /api/pyq:', e.message);
  _routeErrors.push({ route: '/api/pyq', error: e.message });
  app.use('/api/pyq', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'pyq', detail: e.message }));
}

try {
  app.use('/api/notices', require('../src/routes/notices'));
  console.log('[Startup] OK: /api/notices');
} catch (e) {
  console.error('[Startup] FAILED /api/notices:', e.message);
  _routeErrors.push({ route: '/api/notices', error: e.message });
  app.use('/api/notices', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'notices', detail: e.message }));
}

try {
  app.use('/api/timetable', require('../src/routes/timetable'));
  console.log('[Startup] OK: /api/timetable');
} catch (e) {
  console.error('[Startup] FAILED /api/timetable:', e.message);
  _routeErrors.push({ route: '/api/timetable', error: e.message });
  app.use('/api/timetable', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'timetable', detail: e.message }));
}

try {
  const lostfoundRoute = require('../src/routes/lostfound');
  app.use('/api/lostfound',  lostfoundRoute);
  app.use('/api/lost-found', lostfoundRoute);
  console.log('[Startup] OK: /api/lostfound and /api/lost-found');
} catch (e) {
  console.error('[Startup] FAILED /api/lostfound & /api/lost-found:', e.message);
  _routeErrors.push({ route: '/api/lostfound', error: e.message });
  app.use('/api/lostfound',  (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'lostfound', detail: e.message }));
  app.use('/api/lost-found', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'lost-found', detail: e.message }));
}

try {
  app.use('/api/notes', require('../src/routes/notes'));
  console.log('[Startup] OK: /api/notes');
} catch (e) {
  console.error('[Startup] FAILED /api/notes:', e.message);
  _routeErrors.push({ route: '/api/notes', error: e.message });
  app.use('/api/notes', (req, res) => res.status(503).json({ error: 'Route unavailable', route: 'notes', detail: e.message }));
}

console.log('[Startup] All route mounts attempted.');

// ── Public: App config (cover photo URL, etc.) ───────────────────────────────
// No auth required. Cached 60s on CDN. Called by profile page on load.
app.get('/api/config', async (req, res) => {
  try {
    const { supabaseAdmin } = require('../src/lib/supabase-admin');
    const { data, error } = await supabaseAdmin
      .from('app_config')
      .select('key, value');
    if (error) return res.status(500).json({ error: 'DB error' });
    const config = {};
    (data || []).forEach(r => { config[r.key] = r.value; });
    res.set('Cache-Control', 'public, max-age=60');
    res.json({ data: config });
  } catch (err) {
    console.error('[/api/config]', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ── Server-side file upload (uses service role key — no RLS issues) ──────────
// POST /api/upload/sign — Generates direct signed upload URL to Supabase Storage
// Enables high-speed, direct binary streaming from mobile without hitting Vercel 4.5MB limits or 10s timeouts.
app.post('/api/upload/sign', async (req, res) => {
  try {
    const { authGuard } = require('../src/middleware/authGuard');
    await new Promise((resolve, reject) =>
      authGuard(req, res, (err) => (err ? reject(err) : resolve()))
    );
  } catch {
    return;
  }
  try {
    const { supabaseAdmin } = require('../src/lib/supabase-admin');
    const { folder = 'pyq', fileName = 'file.pdf', mime = 'application/pdf' } = req.body;

    const safeFolder = ['posts', 'avatars', 'notes', 'pyq', 'timetable', 'lost-found', 'lostfound'].includes(folder)
      ? folder
      : 'posts';

    const BUCKET = safeFolder === 'pyq' ? 'pyq-files'
                 : safeFolder === 'notes' ? 'notes-files'
                 : 'unigram';

    const rawExt = (fileName || '').includes('.') ? (fileName || '').split('.').pop()?.toLowerCase() : '';
    const cleanExt = rawExt && /^[a-z0-9]{1,8}$/.test(rawExt) ? rawExt : '';
    const mimeExt = mime && mime.includes('pdf') ? 'pdf' : mime && mime.includes('png') ? 'png' : mime && mime.includes('webp') ? 'webp' : '';
    const ext = cleanExt || mimeExt || (safeFolder === 'pyq' ? 'pdf' : 'jpg');
    const randomSuffix = Math.random().toString(36).slice(2, 8);
    const path = `${safeFolder}/${req.profile.id}/${Date.now()}_${randomSuffix}.${ext}`;

    // Ensure bucket exists
    const { data: buckets } = await supabaseAdmin.storage.listBuckets();
    const bucketExists = (buckets || []).some(b => b.name === BUCKET);
    if (!bucketExists) {
      await supabaseAdmin.storage.createBucket(BUCKET, {
        public: true,
        allowedMimeTypes: null,
        fileSizeLimit: 26214400, // 25MB
      });
    }

    // Create signed upload URL (valid for 15 minutes)
    const { data: signedData, error: signErr } = await supabaseAdmin.storage
      .from(BUCKET)
      .createSignedUploadUrl(path);

    if (signErr || !signedData?.signedUrl) {
      console.warn('[/api/upload/sign] sign failed:', signErr?.message);
      return res.status(500).json({ error: signErr?.message || 'Failed to create upload URL' });
    }

    const { data: urlData } = supabaseAdmin.storage.from(BUCKET).getPublicUrl(path);

    res.json({
      signedUrl: signedData.signedUrl,
      token: signedData.token,
      path: signedData.path || path,
      publicUrl: urlData.publicUrl,
      bucket: BUCKET,
    });
  } catch (err) {
    console.error('[/api/upload/sign]', err);
    res.status(500).json({ error: err.message || 'Presign failed' });
  }
});

// POST /api/upload  — base64 body
// Body: { data: '<base64 string>', mime: 'application/pdf' | 'image/...', folder: 'pyq|notes|posts|avatars|timetable', fileName?: '...' }
// Returns: { url: '<public URL>' }
app.post('/api/upload', async (req, res) => {
  try {
    const { authGuard } = require('../src/middleware/authGuard');
    // Run authGuard inline
    await new Promise((resolve, reject) =>
      authGuard(req, res, (err) => (err ? reject(err) : resolve()))
    );
  } catch {
    return; // authGuard already sent the error response
  }
  try {
    const { supabaseAdmin } = require('../src/lib/supabase-admin');
    const { data: b64, mime, folder, fileName } = req.body;

    let resolvedMime = (mime || '').toLowerCase().trim();
    if (!resolvedMime || resolvedMime === 'application/octet-stream') {
      const extFromName = (fileName || '').split('.').pop()?.toLowerCase();
      if (extFromName === 'pdf' || folder === 'pyq') resolvedMime = 'application/pdf';
      else if (['jpg', 'jpeg'].includes(extFromName)) resolvedMime = 'image/jpeg';
      else if (extFromName === 'png') resolvedMime = 'image/png';
      else if (extFromName === 'webp') resolvedMime = 'image/webp';
      else if (extFromName === 'gif') resolvedMime = 'image/gif';
      else if (folder === 'pyq') resolvedMime = 'application/pdf';
    }

    const isImage = resolvedMime.startsWith('image/');
    const isPdf   = resolvedMime === 'application/pdf' || resolvedMime === 'application/x-pdf' || resolvedMime.includes('pdf');
    const isDoc   = resolvedMime.includes('word') || resolvedMime.includes('document') || resolvedMime.includes('text/plain');

    if (!b64 || (!isImage && !isPdf && !isDoc)) {
      return res.status(400).json({ error: 'Valid file data (base64) and mime (image/* or PDF/document) are required' });
    }

    let ext = 'jpg';
    if (isPdf) {
      ext = 'pdf';
    } else if (resolvedMime.includes('wordprocessingml') || resolvedMime.includes('docx')) {
      ext = 'docx';
    } else if (resolvedMime.includes('msword') || resolvedMime.includes('doc')) {
      ext = 'doc';
    } else if (resolvedMime === 'image/png') {
      ext = 'png';
    } else if (resolvedMime === 'image/gif') {
      ext = 'gif';
    } else if (resolvedMime === 'image/webp') {
      ext = 'webp';
    } else if (resolvedMime === 'image/svg+xml') {
      ext = 'svg';
    }

    const safeFolder = ['posts', 'avatars', 'notes', 'pyq', 'timetable', 'lost-found', 'lostfound'].includes(folder)
      ? folder
      : 'posts';

    const BUCKET = safeFolder === 'pyq' ? 'pyq-files'
                 : safeFolder === 'notes' ? 'notes-files'
                 : 'unigram';

    const path   = `${safeFolder}/${req.profile.id}/${Date.now()}.${ext}`;
    const buffer = Buffer.from(b64, 'base64');

    // Ensure bucket exists
    const { data: buckets } = await supabaseAdmin.storage.listBuckets();
    const bucketExists = (buckets || []).some(b => b.name === BUCKET);
    if (!bucketExists) {
      const { error: cbErr } = await supabaseAdmin.storage.createBucket(BUCKET, {
        public: true,
        allowedMimeTypes: null,
        fileSizeLimit: 15728640, // 15MB
      });
      if (cbErr) console.warn('[/api/upload] bucket create warn:', cbErr.message);
    }

    const { error: upErr } = await supabaseAdmin.storage
      .from(BUCKET)
      .upload(path, buffer, {
        contentType: resolvedMime || (isPdf ? 'application/pdf' : 'application/octet-stream'),
        upsert: true,
        cacheControl: '3600',
      });

    if (upErr) {
      console.error('[/api/upload] upload error:', upErr);
      return res.status(500).json({ error: upErr.message || 'Upload failed' });
    }

    const { data: urlData } = supabaseAdmin.storage.from(BUCKET).getPublicUrl(path);
    res.json({ url: urlData.publicUrl });
  } catch (err) {
    console.error('[/api/upload]', err);
    res.status(500).json({ error: err.message || 'Upload failed' });
  }
});

// ── Utility endpoints ─────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', ts: new Date().toISOString(), version: '1.0.0' });
});

app.get('/api/debug', (req, res) => {
  res.json({
    status: 'ok',
    ts:      new Date().toISOString(),
    cwd:     process.cwd(),
    dirname: __dirname,
    route_errors: _routeErrors,
    env: {
      SUPABASE_URL_set:              !!process.env.SUPABASE_URL,
      SUPABASE_SERVICE_ROLE_KEY_set: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
      SUPABASE_ANON_KEY_set:         !!process.env.SUPABASE_ANON_KEY,
      FRONTEND_URL:                  process.env.FRONTEND_URL || null,
      NODE_ENV:                      process.env.NODE_ENV    || null,
    },
  });
});

// ── Fallback / error handlers ─────────────────────────────────────────────────
app.use('/api/*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error('[Error] Global handler:', err.message);
  if (res.headersSent) return next(err);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
