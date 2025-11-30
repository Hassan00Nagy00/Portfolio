import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Boxes, Database, GitBranch, Layers, Shield, Code, Server, Zap, Box, Globe,
  Share2, Radio, Atom, Triangle, FileCode, Palette, Play, FileType, Cloud,
  RefreshCw, CheckCircle, Gauge, Users, MessageCircle, Flag, Workflow, ChevronDown
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/LanguageContext";
import { skillsData } from "@/data/content";

const iconMap: Record<string, typeof Boxes> = {
  Boxes, Database, GitBranch, Layers, Shield, Code, Server, Zap, Box, Globe,
  Share2, Radio, Atom, Triangle, FileCode, Palette, Play, FileType, Cloud,
  RefreshCw, CheckCircle, Gauge, Users, MessageCircle, Flag, Workflow
};

export default function Skills() {
  const { t } = useLanguage();
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const categories = [
    { key: "core", label: t.skills.categories.core, data: skillsData.core },
    { key: "backend", label: t.skills.categories.backend, data: skillsData.backend },
    { key: "frontend", label: t.skills.categories.frontend, data: skillsData.frontend },
    { key: "languages", label: t.skills.categories.languages, data: skillsData.languages },
    { key: "databases", label: t.skills.categories.databases, data: skillsData.databases },
    { key: "tools", label: t.skills.categories.tools, data: skillsData.tools },
    { key: "additional", label: t.skills.categories.additional, data: skillsData.additional },
    { key: "interpersonal", label: t.skills.categories.interpersonal, data: skillsData.interpersonal },
  ];

  const toggleCategory = (key: string) => {
    setExpandedCategory(expandedCategory === key ? null : key);
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {t.skills.title}
            </span>
          </h2>
        </motion.div>

        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover-elevate">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {category.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.data.map((skill) => {
                      const Icon = iconMap[skill.icon] || Code;
                      return (
                        <Badge
                          key={skill.name}
                          variant="secondary"
                          className="flex items-center gap-1.5 px-2 py-1"
                          data-testid={`skill-${skill.name}`}
                        >
                          <Icon className="h-3 w-3" />
                          <span className="text-xs">{skill.name}</span>
                        </Badge>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="md:hidden space-y-2">
          {categories.map((category) => (
            <Card key={category.key}>
              <Button
                variant="ghost"
                className="w-full justify-between p-4 h-auto"
                onClick={() => toggleCategory(category.key)}
                data-testid={`button-expand-${category.key}`}
              >
                <span className="font-medium">{category.label}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    expandedCategory === category.key ? "rotate-180" : ""
                  }`}
                />
              </Button>
              <AnimatePresence>
                {expandedCategory === category.key && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <CardContent className="pt-0 pb-4">
                      <div className="flex flex-wrap gap-2">
                        {category.data.map((skill) => {
                          const Icon = iconMap[skill.icon] || Code;
                          return (
                            <Badge
                              key={skill.name}
                              variant="secondary"
                              className="flex items-center gap-1.5 px-2 py-1"
                            >
                              <Icon className="h-3 w-3" />
                              <span className="text-xs">{skill.name}</span>
                            </Badge>
                          );
                        })}
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
