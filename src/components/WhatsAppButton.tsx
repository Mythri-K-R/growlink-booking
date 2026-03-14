import React from "react";
import { MessageCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const WhatsAppButton = () => {
  const { user } = useAuth();

  const userInfo = user?.user_metadata;
  const name = userInfo?.display_name || userInfo?.name || "Not provided";
  const phone = userInfo?.phone || "Not provided";
  const place = userInfo?.place || "Not provided";

  const message =
    encodeURIComponent(`Hello, I found your nursery website and would like to know more about your plants.

Name: ${name}
Phone: ${phone}
Place: ${place}`);
  const url = `https://wa.me/919742244431?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BD5A] text-primary-foreground rounded-full p-4 shadow-lg hover:shadow-xl transition-all hover:scale-105"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
};

export default WhatsAppButton;
