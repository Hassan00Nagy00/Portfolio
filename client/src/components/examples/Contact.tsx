import { ThemeProvider } from "@/lib/ThemeContext";
import { LanguageProvider } from "@/lib/LanguageContext";
import { Toaster } from "@/components/ui/toaster";
import Contact from "../Contact";

export default function ContactExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Contact />
        <Toaster />
      </LanguageProvider>
    </ThemeProvider>
  );
}
