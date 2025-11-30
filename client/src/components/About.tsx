import { motion } from "framer-motion";
import { MapPin, Clock, Shield, Users, Handshake, Timer, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/LanguageContext";

const softSkillIcons: Record<string, typeof Users> = {
  Teamwork: Users,
  "Client Handling": Handshake,
  "Time Management": Timer,
  "Problem Solving": Lightbulb,
  "العمل الجماعي": Users,
  "التعامل مع العملاء": Handshake,
  "إدارة الوقت": Timer,
  "حل المشكلات": Lightbulb,
};

export default function About() {
  const { t, isRTL } = useLanguage();

  const quickFacts = [
    { icon: MapPin, label: t.about.quickFacts.location },
    { icon: Clock, label: t.about.quickFacts.availability },
    { icon: Shield, label: t.about.quickFacts.military },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {t.about.title}
            </span>
          </h2>
        </motion.div>

        <div className={`grid md:grid-cols-2 gap-8 ${isRTL ? "md:grid-flow-dense" : ""}`}>
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={isRTL ? "md:col-start-2" : ""}
          >
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.about.bio}
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.about.softSkills.map((skill) => {
                    const Icon = softSkillIcons[skill] || Users;
                    return (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="px-3 py-1.5 flex items-center gap-2"
                        data-testid={`badge-skill-${skill}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {skill}
                      </Badge>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={isRTL ? "md:col-start-1" : ""}
          >
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">{t.about.quickFacts.title}</h3>
                <div className="space-y-4">
                  {quickFacts.map((fact, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3"
                      data-testid={`fact-${index}`}
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <fact.icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-foreground">{fact.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
