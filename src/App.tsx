import { useCallback, useState } from "react";
import { UI } from "./content";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Install } from "./components/Install";
import { Limits } from "./components/Limits";
import { Next } from "./components/Next";
import { Numbers } from "./components/Numbers";
import { Quiz } from "./components/Quiz";
import { WhyItMatters } from "./components/WhyItMatters";

export default function App() {
  // The hero button bumps this number. It starts the test in one tap.
  const [startSignal, setStartSignal] = useState(0);
  const startTest = useCallback(() => setStartSignal((n) => n + 1), []);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="skip-link">
        {UI.skipLink}
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Hero onStart={startTest} />
        <Quiz startSignal={startSignal} />
        <WhyItMatters />
        <HowItWorks />
        <Numbers />
        <Limits />
        <Install />
        <Next />
      </main>
      <Footer />
    </div>
  );
}
