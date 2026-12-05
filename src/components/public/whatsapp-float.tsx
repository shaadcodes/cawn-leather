import { MessageCircle } from "lucide-react";

export function WhatsAppFloat({ phoneNumber }: { phoneNumber: string }) {
  const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hello Cawn Leather, I would like to discuss a manufacturing enquiry.")}`;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300 flex items-center justify-center"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
