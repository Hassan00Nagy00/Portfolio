import { ThemeProvider } from "@/lib/ThemeContext";
import { LanguageProvider } from "@/lib/LanguageContext";
import Services from "../Services";

export default function ServicesExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Services />
      </LanguageProvider>
    </ThemeProvider>
  );
}
