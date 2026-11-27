import { Code2, Rocket, Lightbulb, Users, Sparkles, Cloud, Zap, Target } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { GridPattern } from "./DecorativeGraphics";
import { motion } from "motion/react";

export function About() {
  const highlights = [
    {
      icon: Sparkles,
      title: "GenAI Solutions",
      description: "Building intelligent systems with LLMs and transformers",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Cloud,
      title: "Cloud Architecture",
      description: "Designing scalable and resilient cloud infrastructure",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Zap,
      title: "Innovation First",
      description: "Pushing boundaries with cutting-edge AI technologies",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: Target,
      title: "Business Impact",
      description: "Delivering solutions that drive measurable results",
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section id="about" className="py-24 px-4 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-5">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1717501219263-9aa2d6a768d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwQUl8ZW58MXx8fHwxNzY2MDMzODU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Neural Network"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 text-primary">
        <GridPattern />
      </div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-6">
            Transforming Ideas into{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI-Powered Reality
            </span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
            I specialize in architecting and implementing enterprise-grade AI solutions powered by 
            Generative AI and cloud technologies. With expertise in LLMs, RAG systems, and cloud-native 
            architectures, I help organizations harness the power of AI to solve complex business challenges 
            and unlock new opportunities for growth and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center group hover:shadow-lg transition-all duration-300 border-2 h-full">
                  <CardContent className="pt-6">
                    <div className={`inline-flex p-4 bg-gradient-to-br ${highlight.gradient} rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="mb-2">{highlight.title}</h3>
                    <p className="text-muted-foreground">{highlight.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}