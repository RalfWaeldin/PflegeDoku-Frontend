import OriginalAudioText from "./OriginalAudioText";
import PflegeText from "./PflegeText";

export default function TextDisplays({ orginaltext, pflegetext }) {
  return (
    <div className="h-48 grid grid-cols-1 sm:grid-cols-2 gap-3">
      <OriginalAudioText text={orginaltext} />

      <PflegeText text={pflegetext} />
    </div>
  );
}
