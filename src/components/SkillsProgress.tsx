import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Progress } from "./ui/progress";
import { Sparkles, Cloud, Database, Code2 } from "lucide-react";

export function SkillsProgress() {
  const skillsWithProgress = [
    {
      category: "Generative AI & LLMs",
      icon: Sparkles,
      gradient: "from-blue-500 to-cyan-500",
      skills: [
        { name: "GPT-4 & Claude Integration", level: 95 },
        { name: "LangChain & LlamaIndex", level: 90 },
        { name: "RAG Systems", level: 92 },
        { name: "Prompt Engineering", level: 88 },
      ],
    },
    {
      category: "Cloud Platforms",
      icon: Cloud,
      gradient: "from-purple-500 to-pink-500",
      skills: [
        { name: "AWS (Lambda, EC2, S3)", level: 90 },
        { name: "Azure OpenAI Service", level: 85 },
        { name: "Kubernetes & Docker", level: 88 },
        { name: "Serverless Architecture", level: 87 },
      ],
    },
    {
      category: "AI/ML Frameworks",
      icon: Database,
      gradient: "from-orange-500 to-red-500",
      skills: [
        { name: "TensorFlow & PyTorch", level: 85 },
        { name: "Hugging Face Transformers", level: 88 },
        { name: "Vector Databases", level: 90 },
        { name: "Model Fine-tuning", level: 82 },
      ],
    },
    {
      category: "Backend & APIs",
      icon: Code2,
      gradient: "from-green-500 to-emerald-500",
      skills: [
        { name: "Python & FastAPI", level: 93 },
        { name: "Node.js & TypeScript", level: 87 },
        { name: "PostgreSQL & MongoDB", level: 85 },
        { name: "API Design & REST", level: 90 },
      ],
    },
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full mb-6">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span className="text-blue-600">Skill Proficiency</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4">
            Technical{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Expertise Levels
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Demonstrated proficiency across GenAI, cloud, and full-stack technologies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsWithProgress.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 border-2">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`p-3 bg-gradient-to-br ${category.gradient} rounded-lg`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="text-xl">{category.category}</h3>
                    </div>
                    
                    <div className="space-y-5">
                      {category.skills.map((skill, skillIndex) => (
                        <div key={skillIndex}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-muted-foreground">{skill.name}</span>
                            <span className={`bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}>
                              {skill.level}%
                            </span>
                          </div>
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: "100%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.1 }}
                          >
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.1 }}
                                className={`h-full bg-gradient-to-r ${category.gradient} rounded-full`}
                              />
                            </div>
                          </motion.div>
                        </div>
                      ))}
                    </div>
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
