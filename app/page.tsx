import GithubStreak from "./components/GithubStreak";
import { JapaneseBackdrop } from "./components/JapaneseBackdrop";
import { Footer } from "./components/layout/footer";
import HeroSection from "./components/sections/HeroSection";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Studies from "./components/sections/studies";

export default function Home() {
  return (
    <>
      <JapaneseBackdrop />
      <main className="relative z-10 min-h-screen text-foreground">
        <HeroSection />
        <Skills />
        <Projects />
        <Studies />
        <GithubStreak username="darshikbambhroliya-create" />
        <Footer />
      </main>
    </>
  );
}
