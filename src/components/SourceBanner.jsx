export default function SourceBanner({ source, t }) {
  return (
    <div className="rounded-2xl border border-secondary/40 bg-secondary/10 px-3 py-2 text-xs font-medium leading-5 text-slate-600">
      {source === 'firebase' ? t('sourceFirebaseBanner') : t('sourceBanner')}
    </div>
  );
}
