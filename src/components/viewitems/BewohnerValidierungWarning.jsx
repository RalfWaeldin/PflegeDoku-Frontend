export default function BewohnerValidierungsWarning({ warning }) {
  return (
    <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-start gap-2.5">
      <span className="text-amber-600 text-base leading-none">⚠️</span>
      <div className="flex-1">
        <span className="font-semibold block mb-0.5">
          Hinweis zur Bewohnervalidierung
        </span>
        {warning}
      </div>
    </div>
  );
}
