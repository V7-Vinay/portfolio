import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 px-6 relative bg-[#090612] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_100%,rgba(80,32,122,0.28),transparent_70%)]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#838CE5] mb-3">
            Contact
          </p>
          <h2 className="text-4xl md:text-5xl font-medium tracking-[-0.02em] text-white">
            Get In{" "}
            <span className="bg-gradient-to-r from-[#D6B9FC] to-[#838CE5] bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-3 text-white">
                Let&apos;s work together
              </h3>
              <p className="text-sm sm:text-base text-[#9E96B8] leading-relaxed">
                Have a project or opportunity in mind? Drop a message and let&apos;s
                build something impactful together.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#D6B9FC] to-[#838CE5] flex items-center justify-center shadow-[0_0_20px_rgba(214,185,252,0.25)]">
                  <Mail className="text-[#090612]" size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#9E96B8]">
                    Email
                  </p>
                  <p className="text-sm text-white">vinyvini718@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#D6B9FC] to-[#838CE5] flex items-center justify-center shadow-[0_0_20px_rgba(214,185,252,0.25)]">
                  <Phone className="text-[#090612]" size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#9E96B8]">
                    Phone
                  </p>
                  <p className="text-sm text-white">+91 8431166456</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#D6B9FC] to-[#838CE5] flex items-center justify-center shadow-[0_0_20px_rgba(214,185,252,0.25)]">
                  <MapPin className="text-[#090612]" size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#9E96B8]">
                    Location
                  </p>
                  <p className="text-sm text-white">Banashankari, Bangalore</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 backdrop-blur-xl bg-[#130E22]/75 rounded-3xl p-7 sm:p-9 border border-white/10 space-y-5 shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#9E96B8]">
                  Name
                </label>
                <Input
                  required
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="bg-[#090612]/70 border-white/10 text-white placeholder:text-[#9E96B8]/50 focus-visible:ring-[#D6B9FC]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#9E96B8]">
                  Email
                </label>
                <Input
                  required
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="bg-[#090612]/70 border-white/10 text-white placeholder:text-[#9E96B8]/50 focus-visible:ring-[#D6B9FC]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[#9E96B8]">
                Message
              </label>
              <Textarea
                required
                rows={4}
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="bg-[#090612]/70 border-white/10 text-white placeholder:text-[#9E96B8]/50 focus-visible:ring-[#D6B9FC]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D6B9FC] text-[#090612] hover:bg-[#e5d2fd] px-7 py-3 text-[11px] font-semibold tracking-[0.14em] uppercase transition-all duration-300 shadow-[0_0_24px_rgba(214,185,252,0.25)]"
            >
              <Send size={14} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
