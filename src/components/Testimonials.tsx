import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Quote, Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CTO at TechVision AI",
      content: "Balaji's expertise in GenAI and cloud architecture helped us scale our ML infrastructure 10x. His deep understanding of LLMs and RAG systems was instrumental in our product success.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    },
    {
      name: "Michael Rodriguez",
      role: "VP Engineering at CloudScale",
      content: "Working with Balaji on our cloud migration was transformative. His ability to architect scalable solutions while maintaining cost efficiency is exceptional.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    },
    {
      name: "Dr. Priya Sharma",
      role: "Head of AI Research at InnovateML",
      content: "Balaji's implementation of our AI agent system using LangChain and vector databases exceeded expectations. His technical depth and problem-solving skills are world-class.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&h=150&fit=crop",
    },
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full mb-6">
            <Quote className="h-4 w-4 text-blue-600" />
            <span className="text-blue-600">Client Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4">
            What People{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Say About Me
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Trusted by leaders in AI and cloud technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 group">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  
                  <Quote className="h-8 w-8 text-blue-600/20 mb-4" />
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {testimonial.content}
                  </p>
                  
                  <div className="flex items-center gap-3 pt-4 border-t">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-0.5">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="h-full w-full rounded-full object-cover"
                      />
                    </div>
                    <div>
                      <p>{testimonial.name}</p>
                      <p className="text-muted-foreground">{testimonial.role}</p>
                    </div>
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
