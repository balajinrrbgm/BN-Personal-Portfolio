import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Sparkles, Cloud, Brain, Database, Cpu, Network } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { GeometricShapes } from "./DecorativeGraphics";
import { motion } from "motion/react";

export function Skills() {
  const skillCategories = [
    {
      icon: Sparkles,
      title: "Generative AI",
      gradient: "from-blue-500 to-cyan-500",
      skills: [
        "Large Language Models (LLMs)",
        "GPT-4 & Claude Integration",
        "Prompt Engineering",
        "RAG Systems",
        "AI Agents & Automation",
        "Vector Databases",
      ],
    },
    {
      icon: Cloud,
      title: "Cloud Platforms",
      gradient: "from-purple-500 to-pink-500",
      skills: [
        "AWS (EC2, Lambda, S3)",
        "Azure OpenAI Service",
        "Google Cloud Platform",
        "Serverless Architecture",
        "Docker & Kubernetes",
        "CI/CD Pipelines",
      ],
    },
    {
      icon: Brain,
      title: "AI/ML Stack",
      gradient: "from-orange-500 to-red-500",
      skills: [
        "TensorFlow & PyTorch",
        "Hugging Face Transformers",
        "LangChain & LlamaIndex",
        "Model Fine-tuning",
        "Computer Vision",
        "NLP & Text Analytics",
      ],
    },
    {
      icon: Database,
      title: "Data & Backend",
      gradient: "from-green-500 to-emerald-500",
      skills: [
        "Python & FastAPI",
        "Node.js & TypeScript",
        "PostgreSQL & MongoDB",
        "Redis & Caching",
        "API Design",
        "Microservices",
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      
      {/* Background Image */}
      <div className="absolute inset-0 opacity-5">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1690627931320-16ac56eb2588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMG5ldHdvcmt8ZW58MXx8fHwxNzY2MDExMDk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Cloud Computing Network"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Geometric Shapes */}
      <GeometricShapes />
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full mb-6">
            <Cpu className="h-4 w-4 text-blue-600" />
            <span className="text-blue-600">Technical Expertise</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4">
            GenAI & Cloud{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Mastery
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Specialized in building scalable AI-powered applications and cloud-native solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className="relative overflow-hidden group hover:shadow-xl transition-all duration-300 border-2"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                  />
                  <CardContent className="pt-6 relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div
                        className={`p-3 bg-gradient-to-br ${category.gradient} rounded-lg`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-xl">{category.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          variant="secondary"
                          className="px-3 py-1 hover:bg-primary/10 transition-colors cursor-default"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Highlight */}
        <div className="mt-12 text-center">
          <Card className="max-w-4xl mx-auto bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border-blue-200 dark:border-blue-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Network className="h-5 w-5 text-blue-600" />
                <h3 className="text-lg">Core Focus Areas</h3>
              </div>
              <p className="text-muted-foreground">
                Building production-ready LLM applications • Designing scalable cloud architectures • 
                Implementing RAG systems • Fine-tuning AI models • Optimizing cloud costs • 
                MLOps & AI deployment pipelines
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}