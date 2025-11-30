import { motion, AnimatePresence } from "framer-motion";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/LanguageContext";
import { contactInfo } from "@/data/content";

interface MobileCTAProps {
  isVisible: boolean;
}

export default function MobileCTA({ isVisible }: MobileCTAProps) {
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-md border-t border-border md:hidden z-40"
        >
          <Button
            asChild
            className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
            data-testid="button-mobile-hire"
          >
            <a href={`mailto:${contactInfo.email}`}>
              <Mail className="h-4 w-4 mr-2" />
              {t.hero.hireCta}
            </a>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
