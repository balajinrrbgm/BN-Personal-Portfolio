import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Github, ExternalLink, Star, GitFork, Loader2, Sparkles, Cloud, FileText } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { FloatingElements, GridPattern } from "./DecorativeGraphics";
import { FeaturedProjects } from "./FeaturedProjects";

interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  owner: {
    login: string;
  };
}

export function Projects() {
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRepo, setSelectedRepo] = useState<Repository | null>(null);
  const [readmeContent, setReadmeContent] = useState<string>("");
  const [readmeLoading, setReadmeLoading] = useState(false);
  const [readmeError, setReadmeError] = useState<string | null>(null);

  useEffect(() => {
    fetchRepositories();
  }, []);

  useEffect(() => {
    if (selectedRepo) {
      fetchReadme(selectedRepo);
    }
  }, [selectedRepo]);

  const fetchRepositories = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://api.github.com/users/balajinrrbgm/repos?sort=updated&per_page=100"
      );
      
      if (!response.ok) {
        throw new Error("Failed to fetch repositories");
      }
      
      const data = await response.json();
      
      // Keywords for GenAI and Cloud projects
      const aiKeywords = ['ai', 'ml', 'gpt', 'llm', 'neural', 'model', 'learning', 'deep', 'agent', 'langchain', 'openai', 'gen', 'rag', 'transformer', 'nlp', 'vision', 'chatbot', 'assistant'];
      const cloudKeywords = ['cloud', 'aws', 'azure', 'gcp', 'kubernetes', 'docker', 'serverless', 'lambda', 'deploy', 'devops', 'infrastructure'];
      
      // Score repositories based on relevance
      const scoredRepos = data.map((repo: Repository) => {
        let score = 0;
        const searchText = `${repo.name} ${repo.description || ''} ${repo.topics.join(' ')}`.toLowerCase();
        
        // Higher score for AI/ML related projects
        aiKeywords.forEach(keyword => {
          if (searchText.includes(keyword)) score += 10;
        });
        
        // Higher score for Cloud related projects
        cloudKeywords.forEach(keyword => {
          if (searchText.includes(keyword)) score += 8;
        });
        
        // Bonus for stars
        score += repo.stargazers_count * 2;
        
        // Bonus for recent activity
        const daysSinceUpdate = (Date.now() - new Date(repo.updated_at).getTime()) / (1000 * 60 * 60 * 24);
        if (daysSinceUpdate < 30) score += 5;
        else if (daysSinceUpdate < 90) score += 3;
        
        return { ...repo, relevanceScore: score };
      });
      
      // Sort by relevance score and take top projects
      const filteredRepos = scoredRepos
        .sort((a: any, b: any) => b.relevanceScore - a.relevanceScore)
        .slice(0, 12);
      
      setRepos(filteredRepos);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const fetchReadme = async (repo: Repository) => {
    setReadmeLoading(true);
    setReadmeError(null);
    setReadmeContent("");

    try {
      const response = await fetch(
        `https://api.github.com/repos/${repo.owner.login}/${repo.name}/readme`,
        {
          headers: {
            Accept: "application/vnd.github.v3.raw",
          },
        }
      );

      if (!response.ok) {
        throw new Error("README not found");
      }

      const content = await response.text();
      setReadmeContent(content);
    } catch (err) {
      setReadmeError("Unable to load README for this repository");
    } finally {
      setReadmeLoading(false);
    }
  };

  const handleProjectClick = (repo: Repository) => {
    setSelectedRepo(repo);
  };

  const handleCloseDialog = () => {
    setSelectedRepo(null);
    setReadmeContent("");
    setReadmeError(null);
  };

  // Check if project is AI/Cloud related
  const getProjectCategory = (repo: Repository) => {
    const searchText = `${repo.name} ${repo.description || ''} ${repo.topics.join(' ')}`.toLowerCase();
    const isAI = /ai|ml|gpt|llm|neural|model|learning|deep|agent|langchain|openai|gen|rag|transformer|nlp|vision|chatbot|assistant/.test(searchText);
    const isCloud = /cloud|aws|azure|gcp|kubernetes|docker|serverless|lambda|deploy|devops|infrastructure/.test(searchText);
    
    return { isAI, isCloud };
  };

  if (loading) {
    return (
      <section id="projects" className="py-24 px-4 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full mb-6">
              <Sparkles className="h-4 w-4 text-blue-600" />
              <span className="text-blue-600">Portfolio</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-4">
              GenAI & Cloud{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Showcasing innovative AI solutions and cloud architectures
            </p>
          </div>
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="projects" className="py-24 px-4 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full mb-6">
              <Sparkles className="h-4 w-4 text-blue-600" />
              <span className="text-blue-600">Portfolio</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-4">
              GenAI & Cloud{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Showcasing innovative AI solutions and cloud architectures
            </p>
          </div>
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              Unable to load projects. Please visit my{" "}
              <a
                href="https://github.com/balajinrrbgm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                GitHub profile
              </a>{" "}
              directly.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-24 px-4 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-5">
        <ImageWithFallback 
          src="https://images.unsplash.com/flagged/photo-1579274216947-86eaa4b00475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjYwMjk1NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Data Center Technology"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 text-primary">
        <GridPattern />
      </div>
      
      {/* Floating Elements */}
      <FloatingElements />
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full mb-6">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span className="text-blue-600">Portfolio</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4">
            GenAI & Cloud{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Showcasing innovative AI solutions and cloud architectures
          </p>
        </div>

        {/* Featured Projects */}
        <FeaturedProjects />

        {/* All Projects Section */}
        <div className="text-center mb-8">
          <h3 className="text-2xl mb-2">All Projects</h3>
          <p className="text-muted-foreground">Explore my complete repository of GenAI and Cloud solutions</p>
        </div>

        {repos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No repositories found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo) => {
              const { isAI, isCloud } = getProjectCategory(repo);
              return (
                <Card 
                  key={repo.id} 
                  className="flex flex-col hover:shadow-xl transition-all duration-300 border-2 group relative overflow-hidden cursor-pointer"
                  onClick={() => handleProjectClick(repo)}
                >
                  {/* Gradient overlay on hover */}
                  {(isAI || isCloud) && (
                    <div className={`absolute inset-0 bg-gradient-to-br ${
                      isAI && isCloud 
                        ? 'from-blue-500/5 via-purple-500/5 to-pink-500/5' 
                        : isAI 
                        ? 'from-blue-500/5 to-cyan-500/5' 
                        : 'from-purple-500/5 to-pink-500/5'
                    } opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  )}
                  
                  <CardHeader className="relative z-10">
                    <CardTitle className="flex items-start justify-between gap-2">
                      <span className="break-words">{repo.name}</span>
                      {repo.stargazers_count > 0 && (
                        <div className="flex items-center gap-1 text-muted-foreground shrink-0">
                          <Star className="h-4 w-4" />
                          <span>{repo.stargazers_count}</span>
                        </div>
                      )}
                    </CardTitle>
                    <CardDescription className="line-clamp-2">
                      {repo.description || "No description provided"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-between relative z-10">
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {isAI && (
                          <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0">
                            <Sparkles className="h-3 w-3 mr-1" />
                            GenAI
                          </Badge>
                        )}
                        {isCloud && (
                          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                            <Cloud className="h-3 w-3 mr-1" />
                            Cloud
                          </Badge>
                        )}
                      </div>
                      
                      {repo.topics && repo.topics.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {repo.topics.slice(0, 3).map((topic) => (
                            <Badge key={topic} variant="secondary">
                              {topic}
                            </Badge>
                          ))}
                        </div>
                      )}
                    
                      <div className="flex items-center gap-4 text-muted-foreground">
                        {repo.language && (
                          <div className="flex items-center gap-1">
                            <div className="h-3 w-3 rounded-full bg-primary" />
                            <span>{repo.language}</span>
                          </div>
                        )}
                        {repo.forks_count > 0 && (
                          <div className="flex items-center gap-1">
                            <GitFork className="h-4 w-4" />
                            <span>{repo.forks_count}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        asChild 
                        className="flex-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="h-4 w-4 mr-2" />
                          Code
                        </a>
                      </Button>
                      {repo.homepage && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          asChild 
                          className="flex-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Demo
                          </a>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg" 
            asChild
            className="border-2 hover:border-primary/50"
          >
            <a
              href="https://github.com/balajinrrbgm?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="mr-2 h-5 w-5" />
              View All Repositories
            </a>
          </Button>
        </div>
      </div>

      {/* README Dialog */}
      <Dialog open={!!selectedRepo} onOpenChange={(open) => !open && handleCloseDialog()}>
        <DialogContent className="max-w-4xl max-h-[80vh] p-0">
          <DialogHeader className="p-6 pb-4 border-b">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <DialogTitle className="text-2xl mb-2">
                  {selectedRepo?.name}
                </DialogTitle>
                <DialogDescription className="text-base">
                  {selectedRepo?.description || "No description available"}
                </DialogDescription>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                >
                  <a
                    href={selectedRepo?.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4 mr-2" />
                    View on GitHub
                  </a>
                </Button>
              </div>
            </div>
            
            {selectedRepo && (
              <div className="flex flex-wrap gap-2 mt-4">
                {(() => {
                  const { isAI, isCloud } = getProjectCategory(selectedRepo);
                  return (
                    <>
                      {isAI && (
                        <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0">
                          <Sparkles className="h-3 w-3 mr-1" />
                          GenAI
                        </Badge>
                      )}
                      {isCloud && (
                        <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                          <Cloud className="h-3 w-3 mr-1" />
                          Cloud
                        </Badge>
                      )}
                      {selectedRepo.language && (
                        <Badge variant="secondary">
                          {selectedRepo.language}
                        </Badge>
                      )}
                    </>
                  );
                })()}
              </div>
            )}
          </DialogHeader>

          <ScrollArea className="flex-1 p-6">
            {readmeLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : readmeError ? (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">{readmeError}</p>
              </div>
            ) : (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ node, ...props }) => <h1 className="text-2xl mb-4 mt-6" {...props} />,
                    h2: ({ node, ...props }) => <h2 className="text-xl mb-3 mt-5" {...props} />,
                    h3: ({ node, ...props }) => <h3 className="text-lg mb-2 mt-4" {...props} />,
                    p: ({ node, ...props }) => <p className="mb-4 leading-relaxed" {...props} />,
                    a: ({ node, ...props }) => (
                      <a 
                        className="text-primary hover:underline" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        {...props} 
                      />
                    ),
                    code: ({ node, inline, ...props }: any) =>
                      inline ? (
                        <code className="bg-muted px-1.5 py-0.5 rounded text-sm" {...props} />
                      ) : (
                        <code className="block bg-muted p-4 rounded-lg overflow-x-auto my-4" {...props} />
                      ),
                    pre: ({ node, ...props }) => <pre className="my-4" {...props} />,
                    ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-4 space-y-2" {...props} />,
                    ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-4 space-y-2" {...props} />,
                    li: ({ node, ...props }) => <li className="ml-4" {...props} />,
                    blockquote: ({ node, ...props }) => (
                      <blockquote className="border-l-4 border-primary pl-4 italic my-4" {...props} />
                    ),
                    img: ({ node, ...props }) => (
                      <img className="max-w-full h-auto rounded-lg my-4" {...props} />
                    ),
                    table: ({ node, ...props }) => (
                      <div className="overflow-x-auto my-4">
                        <table className="min-w-full border-collapse border border-border" {...props} />
                      </div>
                    ),
                    th: ({ node, ...props }) => (
                      <th className="border border-border px-4 py-2 bg-muted" {...props} />
                    ),
                    td: ({ node, ...props }) => (
                      <td className="border border-border px-4 py-2" {...props} />
                    ),
                  }}
                >
                  {readmeContent}
                </ReactMarkdown>
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </section>
  );
}