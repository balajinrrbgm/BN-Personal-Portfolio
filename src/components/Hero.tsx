import { Button } from "./ui/button";
import { Github, Mail, ArrowDown, Sparkles, Cloud } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { CircuitPattern, FloatingElements } from "./DecorativeGraphics";

export function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1749006590475-4592a5dbf99f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neSUyMGFic3RyYWN0fGVufDF8fHx8MTc2NjAzMzg1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="AI Technology Background"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-pink-950/20 opacity-95" />
      </div>
      
      {/* Circuit Pattern Overlay */}
      <div className="absolute inset-0 text-blue-600 dark:text-blue-400">
        <CircuitPattern />
      </div>
      
      {/* Animated Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl animate-pulse delay-1000" />
      
      {/* Floating Elements */}
      <FloatingElements />
      
      <div className="container mx-auto text-center max-w-5xl relative z-10">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full mb-4">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <p className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              GenAI & Cloud Solutions Specialist
            </p>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl">
            Hi, I'm <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Balaji</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Architecting intelligent cloud solutions and leveraging Generative AI to transform businesses and drive innovation at scale
          </p>
          
          <div className="flex flex-wrap items-center gap-6 justify-center pt-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <span>Generative AI</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Cloud className="h-5 w-5 text-purple-600" />
              <span>Cloud Architecture</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <div className="h-5 w-5 flex items-center justify-center">
                <div className="h-3 w-3 bg-gradient-to-r from-pink-600 to-orange-600 rounded-full" />
              </div>
              <span>AI/ML Solutions</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center pt-8">
            <Button size="lg" onClick={scrollToProjects} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              Explore My Work
              <ArrowDown className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={scrollToContact}>
              <Mail className="mr-2 h-4 w-4" />
              Let's Connect
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  );
}