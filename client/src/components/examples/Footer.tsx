import { ThemeProvider } from "@/lib/ThemeContext";
import { LanguageProvider } from "@/lib/LanguageContext";
import Footer from "../Footer";

export default function FooterExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Footer />
      </LanguageProvider>
    </ThemeProvider>
  );
}
