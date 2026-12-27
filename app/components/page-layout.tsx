import Header from "./header";
import ParticleField from "./particle-field";
import Footer from "./footer";

export default function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-page dark:bg-page-dark text-ink dark:text-ink-dark">
      <ParticleField />
      <Header />
      <div className="relative z-10 px-2 sm:px-4 pt-24 sm:pt-28 pb-10">
        <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-ink/10 dark:border-ink-dark/10 shadow-sm shadow-ink/5">
          {children}
          <Footer />
        </div>
      </div>
    </div>
  );
}
