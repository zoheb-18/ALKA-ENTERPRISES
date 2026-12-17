import { Phone, MessageCircle } from 'lucide-react';
import { CONTACT, waLink } from '../data';

/* ============ Sticky mobile CTA ============ */
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex gap-1.5 border-t border-white/10 bg-[#0B0D0E]/95 p-1 backdrop-blur md:hidden">
      <a
        href={`tel:+${CONTACT.phonesRaw[0]}`}
        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/20 py-3 text-sm text-white"
      >
        <Phone size={15} /> Call
      </a>
      <a
        href={waLink()}
        target="_blank"
        rel="noreferrer"
        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#CC4410] py-3 text-sm font-medium text-white"
      >
        <MessageCircle size={15} /> WhatsApp
      </a>
    </div>
  );
}
