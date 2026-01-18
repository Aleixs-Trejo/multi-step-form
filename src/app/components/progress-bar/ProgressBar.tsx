import { ProgressBarPercentage } from "./ui/ProgressBarPercentage";

export const ProgressBar = () => {
  return (
    <div className="flex flex-col gap-2 min-w-55 w-full max-w-80">
      <span className="text-gray-300">Progreso Actual:</span>
      <div className="w-full h-6 rounded-md bg-zinc-700 relative flex items-center overflow-hidden">
        <ProgressBarPercentage />
      </div>
    </div>
  )
};