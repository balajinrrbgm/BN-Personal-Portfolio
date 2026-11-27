import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Briefcase, Calendar, MapPin, Sparkles, Cloud, Code2 } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      role: "Senior AI/ML Engineer",
      company: "TechCorp AI",
      location: "Remote",
      period: "2023 - Present",
      type: "Full-time",
      gradient: "from-blue-500 to-cyan-500",
      description: "Leading GenAI initiatives and building production-ready LLM applications. Architecting RAG systems and AI agent frameworks.",
      achievements: [
        "Built enterprise RAG system processing 10M+ queries/month",
        "Reduced cloud costs by 40% through optimization",
        "Led team of 5 engineers on GenAI projects",
      ],
      technologies: ["GPT-4", "LangChain", "AWS", "Python", "FastAPI"],
    },
    {
      role: "Cloud Solutions Architect",
      company: "CloudScale Inc",
      location: "San Francisco, CA",
      period: "2021 - 2023",
      type: "Full-time",
      gradient: "from-purple-500 to-pink-500",
      description: "Designed and implemented cloud-native architectures for AI/ML workloads. Managed multi-cloud infrastructure.",
      achievements: [
        "Migrated legacy systems to serverless architecture",
        "Implemented CI/CD pipelines reducing deployment time by 70%",
        "Architected scalable ML training infrastructure",
      ],
      technologies: ["AWS", "Azure", "Kubernetes", "Docker", "Terraform"],
    },
    {
      role: "Machine Learning Engineer",
      company: "AI Innovations Lab",
      location: "New York, NY",
      period: "2019 - 2021",
      type: "Full-time",
      gradient: "from-orange-500 to-red-500",
      description: "Developed ML models and deployed them at scale. Worked on computer vision and NLP projects.",
      achievements: [
        "Built computer vision model with 95% accuracy",
        "Deployed ML models serving 1M+ predictions daily",
        "Optimized model inference latency by 60%",
      ],
      technologies: ["TensorFlow", "PyTorch", "Python", "GCP", "MongoDB"],
    },
  ];

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 to-background" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full mb-6">
            <Briefcase className="h-4 w-4 text-blue-600" />
            <span className="text-blue-600">Career Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4">
            Professional{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Building AI-powered solutions and cloud architectures for leading tech companies
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-xl transition-all duration-300 border-2 group relative overflow-hidden">
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${exp.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                <CardContent className="pt-6 relative z-10">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-2">
                        <div className={`p-2 bg-gradient-to-br ${exp.gradient} rounded-lg mt-1`}>
                          <Briefcase className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl mb-1">{exp.role}</h3>
                          <p className="text-muted-foreground">{exp.company}</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-3 mb-4 ml-14">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{exp.location}</span>
                        </div>
                        <Badge variant="secondary">{exp.type}</Badge>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">{exp.description}</p>
                  
                  <div className="mb-4">
                    <p className="mb-2">Key Achievements:</p>
                    <ul className="space-y-1 ml-4">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-muted-foreground flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <Badge key={i} variant="secondary" className="hover:bg-primary/10 transition-colors">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
