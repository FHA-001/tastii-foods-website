import { waGeneral } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export default function WhatsAppButton() {
  return (
    <a
      href={waGeneral}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Tastii Foods on WhatsApp"
      className="wa-float group fixed right-4 z-40 flex items-center gap-3 rounded-full bg-[#25d366] p-4 text-white shadow-[0_10px_30px_-6px_rgba(18,140,74,0.65)] transition duration-300 hover:-translate-y-1 hover:bg-[#1ebe5b] sm:right-6 sm:pl-5 sm:pr-6"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="hidden text-sm font-bold sm:inline">Chat with us</span>
    </a>
  );
}
