import FluidCanvas from "@/components/FluidCanvas";
import ScrollytellingSection from "@/components/ScrollytellingSection";
import DataFilterEcosystem from "@/components/DataFilterEcosystem";
import MultiStepForm from "@/components/MultiStepForm";
import CheckoutFlow from "@/components/CheckoutFlow";

export default function Home() {
  return (
    <main className="min-h-screen relative font-sans text-white">
      {/* Persistent Fluid Background */}
      <div className="fluid-bg" />
      <FluidCanvas />

      {/* Hero Section */}
      <section className="h-screen w-full flex flex-col items-center justify-center relative z-10 px-6">
        <h1 className="text-6xl md:text-8xl font-light text-center tracking-tight mb-6">
          Premium <span className="font-medium bg-clip-text text-transparent bg-gradient-to-r from-brand-500 to-purple-500">Brand</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 font-light text-center max-w-2xl">
          An interactive, anti-grid experience built for the 60k-70k tier. Scroll to discover the architecture.
        </p>
      </section>

      {/* Feature 1: Scrollytelling Architecture */}
      <ScrollytellingSection />

      {/* Feature 2: Data Filtering */}
      <section className="relative z-10 border-t border-white/5 bg-slate-900/50 backdrop-blur-md">
        <DataFilterEcosystem />
      </section>

      {/* Feature 3: Multi-step Lead Form */}
      <section className="relative z-10 border-t border-white/5 py-24">
        <MultiStepForm />
      </section>

      {/* Feature 4: Checkout Flow */}
      <section className="relative z-10 border-t border-white/5 bg-black/20 pb-32">
        <CheckoutFlow />
      </section>

    </main>
  );
}
