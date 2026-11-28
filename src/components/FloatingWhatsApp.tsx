import WhatsAppIcon from './WhatsAppIcon';

export default function FloatingWhatsApp() {
  const whatsappUrl =
    'https://wa.me/5493471417071?text=Hola%20ZENQO!%20Quiero%20hacer%20una%20consulta%20por%20un%20proyecto.';

  return (
    <aside
      aria-label="Contacto por WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 select-none pb-[env(safe-area-inset-bottom,0px)] pr-[env(safe-area-inset-right,0px)]"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp con ZENQO"
        className="flex items-center justify-center w-[50px] h-[50px] rounded-full bg-[#128C7E] hover:bg-[#0e7064] text-white shadow-[0_2px_10px_rgba(0,0,0,0.3)] transition-colors duration-200 cursor-pointer"
      >
        <WhatsAppIcon className="w-6 h-6 text-white" />
      </a>
    </aside>
  );
}
