import { ThemeProvider } from "@/lib/ThemeContext";
import { LanguageProvider } from "@/lib/LanguageContext";
import Hero from "../Hero";

export default function HeroExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Hero />
      </LanguageProvider>
    </ThemeProvider>
  );
}
