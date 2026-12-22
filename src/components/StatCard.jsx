export default function StatCard({ label, value, description }) {
  return (
    <div className="card-3d-interactive card-3d-shine rounded-2xl border border-white/80 bg-white/95 p-4 shadow-sm ring-1 ring-slate-900/5 backdrop-blur-md sm:rounded-3xl sm:p-5">
      <p className="text-3xl font-bold leading-none text-slate-950">{value}</p>
      <p className="mt-2 font-semibold leading-5 text-slate-700">{label}</p>
      <p className="mt-2 text-sm leading-5 text-slate-500">{description}</p>
    </div>
  );
}
