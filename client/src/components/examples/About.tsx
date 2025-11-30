import { ThemeProvider } from "@/lib/ThemeContext";
import { LanguageProvider } from "@/lib/LanguageContext";
import About from "../About";

export default function AboutExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <About />
      </LanguageProvider>
    </ThemeProvider>
  );
}
