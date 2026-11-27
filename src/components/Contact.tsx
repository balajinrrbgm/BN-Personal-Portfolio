import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Github, Mail, Linkedin, MessageSquare } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { WavePattern } from "./DecorativeGraphics";

export function Contact() {
  const contactMethods = [
    {
      icon: Github,
      label: "GitHub",
      value: "@balajinrrbgm",
      href: "https://github.com/balajinrrbgm",
      gradient: "from-gray-600 to-gray-800",
    },
    {
      icon: Mail,
      label: "Email",
      value: "balaji@example.com",
      href: "mailto:balaji@example.com",
      gradient: "from-blue-600 to-cyan-600",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect with me",
      href: "#",
      gradient: "from-blue-700 to-blue-900",
    },
  ];

  return (
    <section id="contact" className="py-24 px-4 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl" />
      
      {/* Background Image */}
      <div className="absolute inset-0 opacity-5">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1503883391826-af91d7ce0533?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBwYXR0ZXJuJTIwbW9kZXJufGVufDF8fHx8MTc2NTk3MzgxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Modern Pattern"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Wave Pattern */}
      <div className="absolute inset-0">
        <WavePattern />
      </div>
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full mb-6">
            <MessageSquare className="h-4 w-4 text-blue-600" />
            <span className="text-blue-600">Let's Talk</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4">
            Ready to Build{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Something Amazing?
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Whether you're looking to implement GenAI solutions, optimize cloud infrastructure, 
            or discuss innovative AI projects, I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-2 group">
                <CardContent className="pt-6">
                  <a
                    href={method.href}
                    target={method.href.startsWith("http") ? "_blank" : undefined}
                    rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex flex-col items-center text-center gap-3"
                  >
                    <div className={`p-4 bg-gradient-to-br ${method.gradient} rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-muted-foreground">{method.label}</p>
                      <p className="group-hover:text-primary transition-colors">
                        {method.value}
                      </p>
                    </div>
                  </a>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            asChild
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <a href="mailto:balaji@example.com">
              <Mail className="mr-2 h-5 w-5" />
              Send me an email
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}