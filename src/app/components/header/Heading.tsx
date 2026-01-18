import { ProgressBar } from "@/app/components";

export const Heading = () => {
  return (
    <div className="w-full flex flex-col gap-4 md:flex-row md:justify-between md:items-center overflow-hidden">
      <h1 className="text-4xl font-normal">Multi-step form</h1>
      <ProgressBar />
    </div>
  );
};