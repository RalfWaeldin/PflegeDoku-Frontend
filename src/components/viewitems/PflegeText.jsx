export default function PflegeText({ text }) {
  return (
    <div className="p-3 h-48 bg-indigo-50/50 rounded-lg border border-indigo-100 overflow-scroll">
      <div className="text-xs pb-2 text-indigo-600 ">Pflegetext (Deutsch)</div>
      <div className="text-xs text-indigo-300 ">{text}</div>
    </div>
  );
}
