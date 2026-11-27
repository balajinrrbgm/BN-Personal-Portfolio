import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Sparkles, Cloud, Brain, Database, Code2, Cpu, Zap, Layers } from "lucide-react";

export function TechShowcase() {
  const techStack = [
    {
      name: "Large Language Models",
      icon: Brain,
      color: "from-blue-500 to-cyan-500",
      description: "GPT-4, Claude, Gemini",
    },
    {
      name: "Cloud Platforms",
      icon: Cloud,
      color: "from-purple-500 to-pink-500",
      description: "AWS, Azure, GCP",
    },
    {
      name: "Vector Databases",
      icon: Database,
      color: "from-green-500 to-emerald-500",
      description: "Pinecone, Weaviate, Chroma",
    },
    {
      name: "AI Frameworks",
      icon: Sparkles,
      color: "from-orange-500 to-red-500",
      description: "LangChain, LlamaIndex",
    },
    {
      name: "ML Libraries",
      icon: Cpu,
      color: "from-indigo-500 to-purple-500",
      description: "TensorFlow, PyTorch",
    },
    {
      name: "API Development",
      icon: Code2,
      color: "from-teal-500 to-cyan-500",
      description: "FastAPI, Node.js",
    },
    {
      name: "Container Tech",
      icon: Layers,
      color: "from-rose-500 to-pink-500",
      description: "Docker, Kubernetes",
    },
    {
      name: "Serverless",
      icon: Zap,
      color: "from-yellow-500 to-orange-500",
      description: "Lambda, Cloud Functions",
    },
  ];

  return (
    <section className="py-24 px-4 relative overflow-hidden bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full mb-6">
            <Layers className="h-4 w-4 text-blue-600" />
            <span className="text-blue-600">Technology Stack</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4">
            Powered by{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Cutting-Edge Tech
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Leveraging the latest in AI/ML and cloud technologies to build scalable, intelligent solutions
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {techStack.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-xl transition-all duration-300 border-2 h-full">
                  <CardContent className="pt-6 text-center">
                    <div
                      className={`inline-flex p-4 bg-gradient-to-br ${tech.color} rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="mb-2">{tech.name}</h3>
                    <p className="text-muted-foreground">{tech.description}</p>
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
