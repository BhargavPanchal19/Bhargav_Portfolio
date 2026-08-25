import { motion } from "framer-motion";
import { Send, Download, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { submitContactMessage } from "@/lib/contact";
import { isFirebaseConfigured } from "@/lib/firebase";
import { RESUME_DOWNLOAD_NAME, RESUME_PATH } from "@/lib/resume";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!isFirebaseConfigured()) {
      toast({
        title: "Firebase not configured",
        description:
          "Add your VITE_FIREBASE_* keys to artifacts/portfolio/.env and restart the dev server.",
        variant: "destructive",
      });
      return;
    }

    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement)
      .value;

    setIsSubmitting(true);

    try {
      await submitContactMessage({ name, email, message });
      form.reset();
      toast({
        title: "Message sent",
        description: "Thank you for reaching out. I'll get back to you shortly.",
      });
    } catch (error) {
      console.error("Contact form submission failed:", error);
      toast({
        title: "Could not send message",
        description:
          error instanceof Error
            ? error.message
            : "Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="border-t border-border py-32 md:py-48">
      <div className="container mx-auto max-w-5xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 gap-16 md:grid-cols-2"
        >
          <div>
            <h2 className="mb-8 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Let&apos;s Talk
            </h2>
            <h3 className="mb-6 text-4xl font-light text-foreground md:text-6xl">
              Start a conversation.
            </h3>
            <p className="mb-12 font-light leading-relaxed text-muted-foreground">
              Whether you have a project in mind, a role to fill, or just want
              to say hi, my inbox is always open. Let&apos;s build something
              exceptional.
            </p>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:bhargavpnchal19@gmail.com"
                className="inline-block w-fit text-lg font-medium text-foreground transition-colors hover:text-muted-foreground"
              >
                bhargavpnchal19@gmail.com
              </a>
              <div className="mt-4 flex gap-6">
                <a
                  href="https://github.com/BhargavPanchal19"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/bhargav-panchal-08b818315/"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  LinkedIn
                </a>
              </div>

              <div className="mt-8 pt-8 border-t border-border flex flex-col gap-4">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Resume
                </h4>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={RESUME_PATH}
                    download={RESUME_DOWNLOAD_NAME}
                    className="group flex items-center gap-2 border border-border px-4 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:bg-muted"
                    data-testid="contact-download-resume"
                  >
                    <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                    <span>Download PDF</span>
                  </a>
                  <a
                    href={RESUME_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 border border-border px-4 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:bg-muted"
                    data-testid="contact-view-resume"
                  >
                    <ExternalLink className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    <span>View Online</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-border bg-card p-8 md:p-10">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <motion.div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="text-xs font-medium uppercase tracking-widest text-muted-foreground"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  className="border-b border-border bg-transparent pb-2 text-foreground transition-colors placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                  placeholder="Your Name"
                  data-testid="input-name"
                />
              </motion.div>
              <motion.div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="text-xs font-medium uppercase tracking-widest text-muted-foreground"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autoComplete="email"
                  className="border-b border-border bg-transparent pb-2 text-foreground transition-colors placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                  placeholder="Your Email"
                  data-testid="input-email"
                />
              </motion.div>
              <motion.div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-xs font-medium uppercase tracking-widest text-muted-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="resize-none border-b border-border bg-transparent pb-2 text-foreground transition-colors placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                  placeholder="Tell me about your project..."
                  data-testid="input-message"
                />
              </motion.div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group mt-4 flex items-center justify-between bg-foreground px-6 py-4 font-medium text-background transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                data-testid="btn-submit"
              >
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                <Send className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
