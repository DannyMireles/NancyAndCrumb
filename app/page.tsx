import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Story from "@/components/Story";
import Offerings from "@/components/Offerings";
import Order from "@/components/Order";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import { ScrollProgress } from "@/components/motion-primitives";

export default function Home() {
  return (
    <main className="relative">
      <ScrollProgress />
      <Nav />
      <Hero />
      <Marquee />
      <Story />
      <Offerings />
      <Order />
      <Visit />
      <Footer />
    </main>
  );
}
