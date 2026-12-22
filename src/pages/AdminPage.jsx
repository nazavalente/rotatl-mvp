import { useCallback, useEffect, useState } from 'react';
import {
  browserSessionPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { ChevronDown, ChevronUp, RefreshCw, Search, Trash2 } from 'lucide-react';
import { auth } from '../lib/firebaseAuth';
import {
  getTouristMessages,
  saveDestination,
  saveRoute,
  seedDatabase,
  updateTouristMessageStatus,
  deleteTouristMessage,
  setDestinationVerification,
  loadAppData,
  setRouteVerification,
} from '../services/firestoreService';
import { filterItems } from '../utils/routeEngine';

const defaultDestination = {
  name: '',
  category: '',
  municipality: '',
  lat: '',
  lng: '',
  summary: '',
  description: '',
  bestTime: '',
  difficulty: 'Easy',
  transportNote: '',
  estimatedCost: '',
  imageUrl: '',
  imageCredit: '',
  sourceUrl: '',
  dataStatus: 'Pending validation',
  routeTags: '',
};

const defaultRoute = {
  name: '',
  mode: 'microlet',
  area: '',
  fare: '',
  schedule: '',
  status: 'Needs validation',
  color: '#0f766e',
  path: '[]',
  stops: '[]',
  connectedDestinationIds: '[]',
  notes: '',
};

const TABS = [
  { id: 'destinations', label: 'Destinasi' },
  { id: 'routes', label: 'Rute' },
  { id: 'messages', label: 'Pesan wisatawan' },
];

const IDLE_TIMEOUT_MS = 5 * 60 * 1000;

const MESSAGE_TONE_CLASSES = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  error: 'border-red-200 bg-red-50 text-red-800',
  info: 'border-slate-200 bg-slate-50 text-slate-700',
};

export default function AdminPage({ onRefresh, t }) {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [destination, setDestination] = useState(defaultDestination);
  const [route, setRoute] = useState(defaultRoute);
  const [message, setMessage] = useState('');
  const [messageTone, setMessageTone] = useState('info');
  const [touristMessages, setTouristMessages] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [routesList, setRoutesList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('destinations');
  const [destinationFormOpen, setDestinationFormOpen] = useState(false);
  const [routeFormOpen, setRouteFormOpen] = useState(false);
  const [destinationSearch, setDestinationSearch] = useState('');
  const [routeSearch, setRouteSearch] = useState('');

  const showMessage = useCallback((text, tone = 'info') => {
    setMessage(text);
    setMessageTone(tone);
  }, []);

  const handleMessagesError = useCallback(
    async (error) => {
      // Messages are readable only by accounts in the admins allowlist, so
      // this is the first sign that a signed-in account is not an admin.
      if (error?.code === 'permission-denied') {
        await signOut(auth);
        showMessage('Akun ini tidak memiliki akses admin. Hubungi pengelola RotaTL bila Anda memerlukan akses.', 'error');
        return;
      }
      showMessage(error?.message || String(error), 'error');
    },
    [showMessage]
  );

  async function loadDestinations() {
    const data = await loadAppData();
    setDestinations(data.destinations || []);
    setRoutesList(data.routes || []);
  }

  async function loadMessages() {
    try {
      setTouristMessages(await getTouristMessages());
    } catch (error) {
      await handleMessagesError(error);
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return undefined;

    let ignore = false;

    async function loadAdminData() {
      const [messages, data] = await Promise.allSettled([getTouristMessages(), loadAppData()]);
      if (ignore) return;

      if (data.status === 'fulfilled') {
        setDestinations(data.value.destinations || []);
        setRoutesList(data.value.routes || []);
      }

      if (messages.status === 'fulfilled') {
        setTouristMessages(messages.value);
      } else {
        await handleMessagesError(messages.reason);
      }
    }

    loadAdminData();

    return () => {
      ignore = true;
    };
  }, [user, handleMessagesError]);

  useEffect(() => {
    if (!user) return undefined;

    let timeoutId;

    function handleIdleTimeout() {
      signOut(auth);
      showMessage('Sesi berakhir karena tidak ada aktivitas selama 5 menit. Silakan login kembali.', 'info');
    }

    function resetIdleTimer() {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleIdleTimeout, IDLE_TIMEOUT_MS);
    }

    const activityEvents = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll'];
    activityEvents.forEach((eventName) => window.addEventListener(eventName, resetIdleTimer));
    resetIdleTimer();

    return () => {
      clearTimeout(timeoutId);
      activityEvents.forEach((eventName) => window.removeEventListener(eventName, resetIdleTimer));
    };
  }, [user, showMessage]);

  async function handleLogin(event) {
    event.preventDefault();
    setLoading(true);
    showMessage('');

    try {
      // Keep the admin session only until the browser is closed, so a shared
      // or lost device doesn't stay signed in to the admin dashboard.
      await setPersistence(auth, browserSessionPersistence);
      await signInWithEmailAndPassword(auth, email, password);
      showMessage(t('loginSuccess'), 'success');
    } catch (error) {
      showMessage(getAuthErrorMessage(error, t), 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveDestination(event) {
    event.preventDefault();
    setLoading(true);
    showMessage('');

    try {
      await saveDestination(destination);
      setDestination(defaultDestination);
      setDestinationFormOpen(false);
      await onRefresh();
      await loadDestinations();
      showMessage('Destinasi tersimpan.', 'success');
    } catch (error) {
      showMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleSetVerified(id) {
    setLoading(true);
    showMessage('');
    try {
      await setDestinationVerification(id, { verified: true, verified_by: user.email, verified_date: new Date().toISOString() });
      await onRefresh();
      await loadDestinations();
      showMessage('Destinasi ditandai terverifikasi.', 'success');
    } catch (error) {
      showMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveRoute(event) {
    event.preventDefault();
    setLoading(true);
    showMessage('');

    try {
      await saveRoute(route);
      setRoute(defaultRoute);
      setRouteFormOpen(false);
      await onRefresh();
      await loadDestinations();
      showMessage('Rute tersimpan.', 'success');
    } catch (error) {
      showMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleSetRouteVerified(id) {
    setLoading(true);
    showMessage('');

    try {
      await setRouteVerification(id, { verified: true, verified_by: user.email, verified_date: new Date().toISOString() });
      await onRefresh();
      await loadDestinations();
      showMessage('Rute ditandai terverifikasi.', 'success');
    } catch (error) {
      showMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleSeed() {
    if (
      !window.confirm(
        'Seed akan menambahkan data contoh yang BELUM ada di Firestore. Dokumen yang sudah ada tidak akan diubah. Lanjutkan?'
      )
    ) {
      return;
    }

    setLoading(true);
    showMessage('');

    try {
      const { created, skipped } = await seedDatabase();
      await onRefresh();
      await loadDestinations();
      showMessage(
        `Seed selesai: ${created} dokumen baru ditambahkan, ${skipped} dokumen yang sudah ada dilewati.`,
        'success'
      );
    } catch (error) {
      showMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleMessageStatus(id, status) {
    setLoading(true);
    showMessage('');

    try {
      await updateTouristMessageStatus(id, status);
      await loadMessages();
      showMessage('Status pesan diperbarui.', 'success');
    } catch (error) {
      showMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteMessage(id) {
    if (!window.confirm('Hapus pesan ini secara permanen? Tindakan ini tidak bisa dibatalkan.')) {
      return;
    }

    setLoading(true);
    showMessage('');

    try {
      await deleteTouristMessage(id);
      await loadMessages();
      showMessage('Pesan dihapus.', 'success');
    } catch (error) {
      showMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  if (!user) {
    return (
      <main className="mx-auto max-w-xl px-3 py-6 sm:px-4 sm:py-10">
        <section className="rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:rounded-[2rem] sm:p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t('adminLogin')}</p>
          <h1 className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl">{t('manageData')}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">{t('adminLoginText')}</p>

          <form onSubmit={handleLogin} className="mt-6 grid gap-4">
            <Input label={t('email')} type="email" value={email} onChange={setEmail} required />
            <Input label={t('password')} type="password" value={password} onChange={setPassword} required />
            <button disabled={loading} className="rounded-2xl bg-primary px-4 py-3 text-sm font-bold text-white disabled:opacity-60">
              {loading ? t('processing') : t('login')}
            </button>
          </form>

          {message && <StatusBanner text={message} tone={messageTone} />}
        </section>
      </main>
    );
  }

  const unverifiedDestinations = destinations.filter((d) => !d.verification?.verified).length;
  const unverifiedRoutes = routesList.filter((r) => !r.verification?.verified).length;
  const newMessages = touristMessages.filter((m) => (m.status || 'new') === 'new').length;
  const tabCounts = { destinations: destinations.length, routes: routesList.length, messages: touristMessages.length };

  return (
    <main className="mx-auto max-w-7xl px-3 py-5 sm:px-4 sm:py-8">
      <section className="mb-5 flex flex-col justify-between gap-4 rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:mb-6 sm:rounded-[2rem] sm:p-6 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Admin dashboard</p>
          <h1 className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl">Manage RotaTL content</h1>
          <p className="mt-2 text-sm text-slate-500">Signed in as {user.email}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={handleSeed} disabled={loading} className="rounded-2xl bg-secondary px-4 py-3 text-sm font-bold text-dark disabled:opacity-60">
            Seed sample data
          </button>
          <button onClick={() => signOut(auth)} className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-bold text-slate-700">
            Logout
          </button>
        </div>
      </section>

      {message && <StatusBanner text={message} tone={messageTone} className="mb-5" />}

      <div className="mb-6 flex gap-1.5 overflow-x-auto rounded-2xl border border-white/70 bg-white/90 p-1.5 shadow-sm ring-1 ring-slate-900/5 backdrop-blur">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex min-w-max flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
              activeTab === tab.id ? 'bg-primary text-white shadow' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
            <span className={`rounded-full px-2 py-0.5 text-xs ${activeTab === tab.id ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}>
              {tabCounts[tab.id]}
            </span>
          </button>
        ))}
      </div>

      {activeTab === 'destinations' && (
        <div className="grid gap-6">
          <CollapsibleForm
            title="Tambah destinasi baru"
            description="Untuk data survei lapangan, tempat lokal, atau destinasi yang menunggu verifikasi sumber terbuka."
            isOpen={destinationFormOpen}
            onToggle={() => setDestinationFormOpen((open) => !open)}
            onSubmit={handleSaveDestination}
            submitLabel="Save destination"
            loading={loading}
          >
            <FormSection title="Info dasar">
              <Input label="Name" value={destination.name} onChange={(value) => setDestination({ ...destination, name: value })} required />
              <Input label="Category" value={destination.category} onChange={(value) => setDestination({ ...destination, category: value })} required />
              <Input label="Municipality" value={destination.municipality} onChange={(value) => setDestination({ ...destination, municipality: value })} required />
            </FormSection>
            <FormSection title="Lokasi">
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="Latitude" value={destination.lat} onChange={(value) => setDestination({ ...destination, lat: value })} required />
                <Input label="Longitude" value={destination.lng} onChange={(value) => setDestination({ ...destination, lng: value })} required />
              </div>
            </FormSection>
            <FormSection title="Deskripsi">
              <Textarea label="Summary" value={destination.summary} onChange={(value) => setDestination({ ...destination, summary: value })} />
              <Textarea label="Description" value={destination.description} onChange={(value) => setDestination({ ...destination, description: value })} rows={4} />
              <Input label="Best time" value={destination.bestTime} onChange={(value) => setDestination({ ...destination, bestTime: value })} />
              <Input label="Difficulty" value={destination.difficulty} onChange={(value) => setDestination({ ...destination, difficulty: value })} />
              <Textarea label="Transport note" value={destination.transportNote} onChange={(value) => setDestination({ ...destination, transportNote: value })} />
              <Input label="Estimated cost" value={destination.estimatedCost} onChange={(value) => setDestination({ ...destination, estimatedCost: value })} />
            </FormSection>
            <FormSection title="Media & sumber">
              <Input label="Image URL" value={destination.imageUrl} onChange={(value) => setDestination({ ...destination, imageUrl: value })} />
              <Input label="Image credit / license" value={destination.imageCredit} onChange={(value) => setDestination({ ...destination, imageCredit: value })} />
              <Input label="Data source URL" value={destination.sourceUrl} onChange={(value) => setDestination({ ...destination, sourceUrl: value })} />
            </FormSection>
            <FormSection title="Status">
              <Input label="Data status" value={destination.dataStatus} onChange={(value) => setDestination({ ...destination, dataStatus: value })} />
              <Input label="Route tags, comma separated" value={destination.routeTags} onChange={(value) => setDestination({ ...destination, routeTags: value })} />
            </FormSection>
          </CollapsibleForm>

          <ManageListSection
            title="Kelola destinasi"
            countLabel={`${destinations.length} destinasi • ${unverifiedDestinations} belum diverifikasi`}
            search={destinationSearch}
            onSearchChange={setDestinationSearch}
            searchPlaceholder="Cari destinasi..."
            items={filterItems(destinations, destinationSearch, ['name', 'municipality', 'category'])}
            emptyText={destinations.length === 0 ? 'Belum ada destinasi.' : 'Tidak ada destinasi yang cocok dengan pencarian.'}
            renderItem={(item) => (
              <ManageListRow
                key={item.id}
                title={item.name}
                subtitle={item.municipality || item.category}
                verified={item.verification?.verified}
                onVerify={() => handleSetVerified(item.id)}
              />
            )}
          />
        </div>
      )}

      {activeTab === 'routes' && (
        <div className="grid gap-6">
          <CollapsibleForm
            title="Tambah rute"
            description="Gunakan array JSON untuk path, stops, dan connected destination IDs agar data rute tetap terstruktur."
            isOpen={routeFormOpen}
            onToggle={() => setRouteFormOpen((open) => !open)}
            onSubmit={handleSaveRoute}
            submitLabel="Save route"
            loading={loading}
          >
            <FormSection title="Info dasar">
              <Input label="Name" value={route.name} onChange={(value) => setRoute({ ...route, name: value })} required />
              <Input label="Mode" value={route.mode} onChange={(value) => setRoute({ ...route, mode: value })} required />
              <Input label="Area" value={route.area} onChange={(value) => setRoute({ ...route, area: value })} />
              <Input label="Fare" value={route.fare} onChange={(value) => setRoute({ ...route, fare: value })} />
              <Input label="Schedule" value={route.schedule} onChange={(value) => setRoute({ ...route, schedule: value })} />
              <Input label="Status" value={route.status} onChange={(value) => setRoute({ ...route, status: value })} />
              <Input label="Color" value={route.color} onChange={(value) => setRoute({ ...route, color: value })} />
            </FormSection>
            <FormSection title="Geometri rute (JSON)">
              <Textarea label="Path JSON" value={route.path} onChange={(value) => setRoute({ ...route, path: value })} rows={4} />
              <Textarea label="Stops JSON" value={route.stops} onChange={(value) => setRoute({ ...route, stops: value })} rows={4} />
              <Textarea label="Connected destination IDs JSON" value={route.connectedDestinationIds} onChange={(value) => setRoute({ ...route, connectedDestinationIds: value })} rows={3} />
            </FormSection>
            <FormSection title="Catatan">
              <Textarea label="Notes" value={route.notes} onChange={(value) => setRoute({ ...route, notes: value })} />
            </FormSection>
          </CollapsibleForm>

          <ManageListSection
            title="Kelola rute"
            countLabel={`${routesList.length} rute • ${unverifiedRoutes} belum diverifikasi`}
            search={routeSearch}
            onSearchChange={setRouteSearch}
            searchPlaceholder="Cari rute..."
            items={filterItems(routesList, routeSearch, ['name', 'mode', 'area'])}
            emptyText={routesList.length === 0 ? 'Belum ada rute.' : 'Tidak ada rute yang cocok dengan pencarian.'}
            renderItem={(item) => (
              <ManageListRow
                key={item.id}
                title={item.name}
                subtitle={item.mode || item.status}
                verified={item.verification?.verified}
                onVerify={() => handleSetRouteVerified(item.id)}
              />
            )}
          />
        </div>
      )}

      {activeTab === 'messages' && (
        <section className="rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:rounded-[2rem] sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">Tourist messages</p>
              <h2 className="mt-1 text-xl font-black text-slate-950">Questions from visitors</h2>
              <p className="mt-1 text-sm text-slate-500">{touristMessages.length} pesan • {newMessages} baru</p>
            </div>
            <button
              type="button"
              onClick={loadMessages}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 text-sm font-bold text-slate-700 disabled:opacity-60"
            >
              <RefreshCw size={16} />
              Refresh messages
            </button>
          </div>

          <div className="mt-5 grid gap-3">
            {touristMessages.length === 0 ? (
              <EmptyState text="Belum ada pertanyaan dari wisatawan." />
            ) : (
              touristMessages.map((item) => (
                <article key={item.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <p className="font-bold text-slate-950">{item.name}</p>
                      <a href={`mailto:${item.email}`} className="text-sm font-semibold text-primary">
                        {item.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={item.status || 'new'}
                        onChange={(event) => handleMessageStatus(item.id, event.target.value)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-primary"
                      >
                        <option value="new">New</option>
                        <option value="in_review">In review</option>
                        <option value="resolved">Resolved</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(item.id)}
                        disabled={loading}
                        title="Hapus pesan"
                        aria-label="Hapus pesan"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-100 disabled:opacity-60"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-700">{item.message}</p>
                </article>
              ))
            )}
          </div>
        </section>
      )}
    </main>
  );
}

function StatusBanner({ text, tone = 'info', className = '' }) {
  return (
    <p className={`rounded-2xl border p-4 text-sm font-medium ${MESSAGE_TONE_CLASSES[tone] || MESSAGE_TONE_CLASSES.info} ${className}`}>
      {text}
    </p>
  );
}

function FormSection({ title, children }) {
  return (
    <div className="grid gap-4 border-t border-slate-100 pt-5 first:border-t-0 first:pt-0">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{title}</p>
      {children}
    </div>
  );
}

function CollapsibleForm({ title, description, isOpen, onToggle, onSubmit, submitLabel, loading, children }) {
  return (
    <section className="rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:rounded-[2rem] sm:p-6">
      <button type="button" onClick={onToggle} className="flex w-full items-center justify-between gap-3 text-left">
        <div>
          <h2 className="text-xl font-bold text-slate-950">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
        </div>
        {isOpen ? <ChevronUp className="shrink-0 text-slate-400" size={20} /> : <ChevronDown className="shrink-0 text-slate-400" size={20} />}
      </button>

      {isOpen && (
        <form onSubmit={onSubmit} className="mt-6 grid gap-5 border-t border-slate-100 pt-6">
          {children}
          <button disabled={loading} className="rounded-2xl bg-primary px-4 py-3 text-sm font-bold text-white disabled:opacity-60">
            {loading ? 'Saving...' : submitLabel}
          </button>
        </form>
      )}
    </section>
  );
}

function ManageListSection({ title, countLabel, search, onSearchChange, searchPlaceholder, items, emptyText, renderItem }) {
  return (
    <section className="rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:rounded-[2rem] sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-950">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">{countLabel}</p>
        </div>
        <label className="relative">
          <span className="sr-only">{searchPlaceholder}</span>
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={searchPlaceholder}
            className="w-full min-w-0 rounded-2xl border border-slate-200 bg-white/80 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary sm:w-64"
          />
        </label>
      </div>

      <div className="mt-4 grid gap-3">
        {items.length === 0 ? <EmptyState text={emptyText} /> : items.map(renderItem)}
      </div>
    </section>
  );
}

function ManageListRow({ title, subtitle, verified, onVerify }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-3">
      <div>
        <div className="font-bold text-slate-950">{title}</div>
        <div className="text-sm text-slate-600">{subtitle}</div>
      </div>
      <div className="flex items-center gap-3">
        {verified ? (
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800">Verified</span>
        ) : (
          <button onClick={onVerify} className="rounded-2xl bg-primary px-3 py-2 text-sm font-bold text-white">
            Mark verified
          </button>
        )}
      </div>
    </div>
  );
}

function EmptyState({ text }) {
  return <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">{text}</p>;
}

function Input({ label, value, onChange, type = 'text', required = false }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-700">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        className="min-h-12 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-base font-normal outline-none focus:border-primary sm:text-sm"
      />
    </label>
  );
}

function Textarea({ label, value, onChange, rows = 3 }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-700">
      {label}
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={rows}
        className="min-h-28 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-base font-normal outline-none focus:border-primary sm:text-sm"
      />
    </label>
  );
}

function getAuthErrorMessage(error, t) {
  const code = error?.code || '';

  const messages = {
    'auth/invalid-credential': t('authInvalidCredential'),
    'auth/user-not-found': t('authUserNotFound'),
    'auth/wrong-password': t('authWrongPassword'),
    'auth/invalid-email': t('authInvalidEmail'),
    'auth/too-many-requests': t('authTooManyRequests'),
    'auth/network-request-failed': t('authNetworkFailed'),
    'auth/configuration-not-found': t('authNotReady'),
    'auth/operation-not-allowed': t('authOperationNotAllowed'),
  };

  return messages[code] || t('authFallback');
}
