import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Navigation } from "./components/Navigation";
import { Skills } from "./components/Skills";
import { TechShowcase } from "./components/TechShowcase";
import { StatsSection } from "./components/StatsSection";
import { ScrollToTop } from "./components/ScrollToTop";
import { Experience } from "./components/Experience";
import { Testimonials } from "./components/Testimonials";
import { SkillsProgress } from "./components/SkillsProgress";
import { CallToAction } from "./components/CallToAction";
import { Sparkles } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <ScrollToTop />
      <main>
        <Hero />
        <Skills />
        <SkillsProgress />
        <TechShowcase />
        <About />
        <Experience />
        <StatsSection />
        <Projects />
        <Testimonials />
        <CallToAction />
        <Contact />
      </main>
      <footer className="border-t py-12 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Balaji
            </span>
          </div>
          <p className="text-muted-foreground mb-6">
            Building the future with Generative AI and Cloud Technologies
          </p>
          <div className="flex items-center justify-center gap-4 mb-6">
            <a
              href="https://github.com/balajinrrbgm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              GitHub
            </a>
            <span className="text-muted-foreground">•</span>
            <a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-muted-foreground">•</span>
            <a
              href="mailto:balaji@example.com"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Email
            </a>
          </div>
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Balaji. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}