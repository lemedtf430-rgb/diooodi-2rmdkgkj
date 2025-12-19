import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  darkMode?: boolean;
  language?: 'fr' | 'ar';
}

export function WhatsAppButton({ darkMode = false, language = 'fr' }: WhatsAppButtonProps) {
  const whatsappNumber = '+212600000000';
  const message = language === 'fr'
    ? 'Bonjour! Je suis intéressé par vos produits. Frais de livraison à partir de 100 DH. Livraison en 24-72h partout au Maroc.'
    : 'مرحبا! أنا مهتم بمنتجاتكم. رسوم التوصيل تبدأ من 100 درهم. التوصيل خلال 24-72 ساعة في جميع أنحاء المغرب.';

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full shadow-2xl transition-all hover:scale-105 group ${
        darkMode ? 'shadow-green-500/20' : 'shadow-green-500/40'
      }`}
    >
      <MessageCircle className="w-6 h-6 group-hover:animate-bounce" />
      <span className="hidden sm:inline">
        {language === 'fr' ? 'Contactez-nous' : 'اتصل بنا'}
      </span>
    </a>
  );
}
