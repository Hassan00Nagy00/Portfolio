import { ThemeProvider } from "@/lib/ThemeContext";
import { LanguageProvider } from "@/lib/LanguageContext";
import ProjectDetail from "../ProjectDetail";

export default function ProjectDetailExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ProjectDetail projectId="job-seekers" onBack={() => console.log("Back clicked")} />
      </LanguageProvider>
    </ThemeProvider>
  );
}
