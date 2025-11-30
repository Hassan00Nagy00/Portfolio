import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowRight, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/LanguageContext";
import { projectsData } from "@/data/content";

type FilterType = "all" | "backend" | "frontend" | "landing" | "ongoing";

export default function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<FilterType>("all");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const filteredProjects = filter === "all"
    ? projectsData
    : projectsData.filter((p) => p.type === filter);

  const filters: { key: FilterType; label: string }[] = [
    { key: "all", label: t.projects.filterAll },
    { key: "backend", label: t.projects.filterBackend },
    { key: "frontend", label: t.projects.filterFrontend },
    { key: "landing", label: t.projects.filterLanding },
    { key: "ongoing", label: t.projects.filterOngoing },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {t.projects.title}
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {filters.map((f) => (
            <Button
              key={f.key}
              variant={filter === f.key ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(f.key)}
              data-testid={`filter-${f.key}`}
            >
              {f.label}
            </Button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  className="h-full hover-elevate cursor-pointer group"
                  onClick={() => setSelectedProject(
                    selectedProject === project.id ? null : project.id
                  )}
                  data-testid={`card-project-${project.id}`}
                >
                  <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded-t-md flex items-center justify-center">
                    <BarChart3 className="h-12 w-12 text-muted-foreground/30" />
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <CardTitle className="text-lg">{project.title}</CardTitle>
                        <Badge variant="outline" className="mt-2">
                          {project.type}
                        </Badge>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors group-hover:translate-x-1 duration-200" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">
                      {project.description}
                    </CardDescription>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.techStack.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <AnimatePresence>
                      {selectedProject === project.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 border-t border-border">
                            <h4 className="text-sm font-medium mb-2">Key Highlights</h4>
                            <ul className="text-sm text-muted-foreground space-y-1 mb-4">
                              {project.highlights.map((highlight, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span className="text-primary">-</span>
                                  {highlight}
                                </li>
                              ))}
                            </ul>
                            <div className="flex gap-2">
                              {project.github && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  asChild
                                  onClick={(e) => e.stopPropagation()}
                                  data-testid={`button-github-${project.id}`}
                                >
                                  <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    <Github className="h-4 w-4 mr-1" />
                                    {t.projects.viewSource}
                                  </a>
                                </Button>
                              )}
                              {project.live && (
                                <Button
                                  size="sm"
                                  asChild
                                  onClick={(e) => e.stopPropagation()}
                                  data-testid={`button-live-${project.id}`}
                                >
                                  <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    <ExternalLink className="h-4 w-4 mr-1" />
                                    {t.projects.liveDemo}
                                  </a>
                                </Button>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
