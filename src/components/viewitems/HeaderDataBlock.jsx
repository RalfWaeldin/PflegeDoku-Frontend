export default function HeaderDatablock({ title, value }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-slate-500">{title}</h3>
      <p className="text-xs text-slate-500">{value}</p>
    </div>
  );
}
