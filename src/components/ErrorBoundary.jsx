import { Component } from 'react';
import { getTranslation } from '../i18n';

function readLanguage() {
  try {
    return localStorage.getItem('rotatl-language') || 'en';
  } catch {
    return 'en';
  }
}

/**
 * Last-resort guard: without it, any render error unmounts the whole app and
 * leaves visitors on a blank white page.
 */
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('RotaTL crashed:', error, info?.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;

    const t = (key) => getTranslation(readLanguage(), key);

    return (
      <main className="mx-auto grid min-h-screen max-w-xl place-items-center px-4 py-10">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 text-slate-700 shadow-sm">
          <h1 className="text-2xl font-black text-slate-950">{t('errorTitle')}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">{t('errorText')}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-2xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-red-800"
          >
            {t('errorReload')}
          </button>
        </div>
      </main>
    );
  }
}
