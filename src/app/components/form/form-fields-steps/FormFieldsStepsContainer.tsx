interface Props {
  title: string;
  children: React.ReactNode;
}

export const FormFieldsStepsContainer = ({ title, children }: Props) => {
  return (
    <div className="w-full flex flex-col gap-4">
      <h2 className="text-2xl font-semibold">{title}</h2>
      {children}
    </div>
  );
};