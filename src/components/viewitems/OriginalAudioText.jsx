export default function OriginalAudioText({ text }) {
  return (
    <div className="p-3 h-48 bg-indigo-50/50 rounded-lg border border-indigo-100 overflow-scroll">
      <div className="text-xs text-indigo-600 pb-2">Orginal Text</div>
      <div className="text-xs text-indigo-300 ">{text}</div>
    </div>
  );
}
