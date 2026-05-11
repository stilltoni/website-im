import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";

export default function Home() {
  return (
    <div className="min-h-screen">



      <main>
        <Hero />
        <Services />
      </main>

    </div>
  );
}