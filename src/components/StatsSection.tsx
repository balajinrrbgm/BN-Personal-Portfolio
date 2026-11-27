import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Sparkles, Cloud, Code2, Rocket } from "lucide-react";

export function StatsSection() {
  const stats = [
    {
      icon: Sparkles,
      value: "50+",
      label: "AI Projects",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Cloud,
      value: "100+",
      label: "Cloud Deployments",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Code2,
      value: "10+",
      label: "Tech Stacks",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: Rocket,
      value: "99%",
      label: "Client Satisfaction",
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section className="py-16 px-4 relative overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center hover:shadow-lg transition-all duration-300 border-2 group">
                  <CardContent className="pt-6">
                    <div
                      className={`inline-flex p-3 bg-gradient-to-br ${stat.gradient} rounded-xl mb-3 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div className={`text-3xl mb-1 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                      {stat.value}
                    </div>
                    <p className="text-muted-foreground">{stat.label}</p>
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
