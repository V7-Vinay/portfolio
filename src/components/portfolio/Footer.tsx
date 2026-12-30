import { Github, Linkedin, Mail, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative py-12 bg-[#090612] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#D6B9FC] via-[#838CE5] to-[#50207A] flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-[#090612]" />
            </span>
            <span className="text-sm font-semibold text-white">vinay.dev</span>
          </div>

          <div className="flex gap-5">
            <a
              href="https://github.com/V7-Vinay"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#9E96B8] hover:text-[#D6B9FC] transition-all duration-300 hover:scale-110"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/vinay-gb-2918842a2/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#9E96B8] hover:text-[#D6B9FC] transition-all duration-300 hover:scale-110"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://www.instagram.com/v7_vinay/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#9E96B8] hover:text-[#D6B9FC] transition-all duration-300 hover:scale-110"
            >
              <Instagram size={20} />
            </a>
            <a
              href="mailto:vinyvini718@gmail.com"
              aria-label="Email"
              className="text-[#9E96B8] hover:text-[#D6B9FC] transition-all duration-300 hover:scale-110"
            >
              <Mail size={20} />
            </a>
          </div>

          <p className="text-xs text-[#9E96B8]">
            © {new Date().getFullYear()} Vinay-V7. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
