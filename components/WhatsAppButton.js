import { MessageSquare } from "lucide-react";
import { SITE } from "@/lib/site";

// No hooks or browser APIs, so this can stay a Server Component.
export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${SITE.phoneDigits}?text=${encodeURIComponent(`Hi ${SITE.name}, I have a question.`)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-green-500 p-3 sm:px-5 sm:py-3 text-sm font-semibold text-white shadow-xl shadow-green-500/20 transition hover:bg-green-600"
    >
      <MessageSquare size={18} aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
