import { ThemeProvider } from "@/lib/ThemeContext";
import { LanguageProvider } from "@/lib/LanguageContext";
import Projects from "../Projects";

export default function ProjectsExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Projects />
      </LanguageProvider>
    </ThemeProvider>
  );
}
