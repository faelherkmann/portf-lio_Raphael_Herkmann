import { LanguageProvider } from "./i18n/LanguageContext";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Ticker } from "./components/Ticker";
import { Story } from "./components/Story";
import { Principles } from "./components/Principles";
import { Stack } from "./components/Stack";
import { FeaturedProjects } from "./components/FeaturedProjects";
import { ProjectGrid } from "./components/ProjectGrid";
import { Contact } from "./components/Contact";
import { GeekBreak } from "./components/GeekBreak";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Story />
        <Principles />
        <Stack />
        <FeaturedProjects />
        <ProjectGrid />
        <Contact />
        <GeekBreak />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
