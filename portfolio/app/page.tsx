import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center p-8 selection:bg-black selection:text-white">
      <div className="max-w-4xl w-full flex flex-col items-center gap-12">
        
        {/* Placeholder for your actual header/intro */}
        <header className="text-center">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 border-b-8 border-black pb-4 inline-block">
            Artist Portfolio
          </h1>
          <p className="text-xl font-medium mt-4 max-w-lg mx-auto">
            A minimalist digital space showcasing illustration, design, and projects.
          </p>
        </header>

        {/* The Contact Form */}
        <section className="w-full pt-12">
          <ContactForm />
        </section>

      </div>
    </main>
  );
}