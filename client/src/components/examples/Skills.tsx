import { ThemeProvider } from "@/lib/ThemeContext";
import { LanguageProvider } from "@/lib/LanguageContext";
import Skills from "../Skills";

export default function SkillsExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Skills />
      </LanguageProvider>
    </ThemeProvider>
  );
}
