import { BookingProvider } from "@/components/BookingContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Team } from "@/components/Team";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <BookingProvider>
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <Services />
          <Team />
          <Location />
        </main>
        <Footer />
      </div>
    </BookingProvider>
  );
}
