import React from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { businessConfig } from '@/config/business';
import { useCateringStore } from '@/stores/useCateringStore';
import { openWhatsAppChat } from '@/utils/whatsapp';

export const FloatingActions: React.FC = () => {
  const { pathname } = useLocation();
  const totalCount = useCateringStore((s) => s.getTotalItemCount());
  const setCartDrawerOpen = useCateringStore((s) => s.setCartDrawerOpen);

  const handleQuickWhatsApp = () => {
    const msg = `Hello ${businessConfig.brandName},\nI would like to enquire about Indian catering availability and a customized quotation.`;
    openWhatsAppChat(msg);
  };

  return (
    <div className="fixed bottom-5 right-4 z-30 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {totalCount > 0 && pathname !== '/cart' && (
        <button
          type="button"
          onClick={() => setCartDrawerOpen(true)}
          aria-label={`Open catering cart with ${totalCount} items`}
          className="flex items-center gap-2 rounded-full border border-gold/55 bg-charcoal-deep/95 px-4 py-2.5 text-xs font-semibold text-ivory shadow-royal backdrop-blur-md transition hover:scale-105 hover:border-gold"
        >
          <ShoppingBag className="h-4 w-4 text-gold" />
          <span>{totalCount} Selected</span>
        </button>
      )}

      <button
        type="button"
        onClick={handleQuickWhatsApp}
        aria-label="Chat on WhatsApp for catering enquiries"
        className="flex h-13 w-13 items-center justify-center rounded-full border border-gold/40 bg-[#1B6E43] p-3.5 text-white shadow-royal transition hover:scale-105 hover:bg-[#228552] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </div>
  );
};
