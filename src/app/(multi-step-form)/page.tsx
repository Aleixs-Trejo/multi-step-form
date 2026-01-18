import { FormFieldsSteps, Heading } from "../components";
import DocumentPreview from "../components/document/DocumentPreview";

export default async function Home() {
  return (
    <main className="w-full min-h-h-main py-12">
      <section className="w-9/10 max-w-7xl mx-auto text-white">
        <div className="flex flex-col gap-4">
          <div className="w-full flex flex-col gap-8">
            {/* Encabezado - Title + Progress */}
            <Heading />

            <div className="flex flex-col md:flex-row gap-4 overflow-hidden">
              <FormFieldsSteps />

              <DocumentPreview />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}