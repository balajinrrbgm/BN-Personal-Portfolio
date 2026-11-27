import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Sparkles, Cloud, Github, ExternalLink, Star } from "lucide-react";

export function FeaturedProjects() {
  const featured = [
    {
      name: "AI Chat Assistant",
      description: "Enterprise-grade conversational AI powered by GPT-4 and RAG, featuring multi-document search, context-aware responses, and seamless integration with vector databases.",
      stars: 234,
      tags: ["GenAI", "LangChain", "Python", "FastAPI"],
      github: "https://github.com/balajinrrbgm/ai-chat-assistant",
      demo: "#",
      gradient: "from-blue-500 to-cyan-500",
      icon: Sparkles,
    },
    {
      name: "Cloud ML Pipeline",
      description: "Serverless ML training and deployment pipeline on AWS, with auto-scaling, cost optimization, and real-time monitoring for production ML models.",
      stars: 187,
      tags: ["Cloud", "AWS Lambda", "Kubernetes", "MLOps"],
      github: "https://github.com/balajinrrbgm/cloud-ml-pipeline",
      demo: "#",
      gradient: "from-purple-500 to-pink-500",
      icon: Cloud,
    },
  ];

  return (
    <div className="mb-16">
      <div className="text-center mb-8">
        <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 px-4 py-1">
          <Star className="h-3 w-3 mr-1 fill-white" />
          Featured Projects
        </Badge>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {featured.map((project, index) => {
          const Icon = project.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-2xl transition-all duration-300 border-2 group relative overflow-hidden">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <CardContent className="pt-6 relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 bg-gradient-to-br ${project.gradient} rounded-xl`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                      <span>{project.stars}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl mb-3">{project.name}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      asChild 
                      className="flex-1"
                    >
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-4 w-4 mr-2" />
                        View Code
                      </a>
                    </Button>
                    <Button 
                      size="sm" 
                      asChild 
                      className={`flex-1 bg-gradient-to-r ${project.gradient} hover:opacity-90`}
                    >
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
