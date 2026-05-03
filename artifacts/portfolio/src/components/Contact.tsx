import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent",
        description: "Thank you for reaching out. I'll get back to you shortly.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <section id="contact" className="py-32 md:py-48 bg-[#0a0a0a] border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-16"
        >
          <div>
            <h2 className="text-sm tracking-[0.2em] text-white/40 uppercase font-medium mb-8">Let's Talk</h2>
            <h3 className="text-4xl md:text-6xl font-light text-white mb-6">
              Start a conversation.
            </h3>
            <p className="text-white/50 leading-relaxed font-light mb-12">
              Whether you have a project in mind, a role to fill, or just want to say hi, my inbox is always open. Let's build something exceptional.
            </p>
            
            <div className="flex flex-col gap-4">
              <a href="mailto:hello@bhargav.dev" className="text-lg text-white hover:text-white/70 transition-colors inline-block w-fit font-medium">hello@bhargav.dev</a>
              <div className="flex gap-6 mt-4">
                <a href="#" className="text-white/40 hover:text-white transition-colors">GitHub</a>
                <a href="#" className="text-white/40 hover:text-white transition-colors">LinkedIn</a>
                <a href="#" className="text-white/40 hover:text-white transition-colors">Twitter</a>
              </div>
            </div>
          </div>

          <div className="bg-[#0c0c0c] p-8 md:p-10 border border-white/10">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs uppercase tracking-widest text-white/50 font-medium">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  required
                  className="bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-white transition-colors placeholder:text-white/20"
                  placeholder="John Doe"
                  data-testid="input-name"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs uppercase tracking-widest text-white/50 font-medium">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  className="bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-white transition-colors placeholder:text-white/20"
                  placeholder="john@example.com"
                  data-testid="input-email"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-white/50 font-medium">Message</label>
                <textarea 
                  id="message" 
                  required
                  rows={4}
                  className="bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-white transition-colors resize-none placeholder:text-white/20"
                  placeholder="Tell me about your project..."
                  data-testid="input-message"
                />
              </div>
              
              <button 
                type="submit"
                disabled={isSubmitting}
                className="group flex items-center justify-between bg-white text-black px-6 py-4 mt-4 font-medium hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="btn-submit"
              >
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
