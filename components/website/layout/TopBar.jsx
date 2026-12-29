
export default function TopBar() {
  return (
    <div className="bg-brand-dark text-slate-200 text-xs sm:text-sm border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2">
        
        <div className="flex items-center justify-between gap-2">
          
          {/* Contact Information */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 lg:gap-10 min-w-0">
            
            {/* Emergency Helpline */}
            <span className="flex items-center gap-2 whitespace-nowrap">
              <i className="fa-solid fa-phone-volume text-brand-gold"></i>
              <span>
                Contact Number:{" "}
                <strong className="text-white">
                  0330-2262264 / 0343-3089373
                </strong>
              </span>
            </span>

            {/* Email - Visible on all screens */}
            <span className="flex items-center gap-2 min-w-0">
              <i className="fa-solid fa-envelope text-blue-400 shrink-0"></i>
              <span className="truncate">
                Kokanhelpfoundation123@gmail.com
              </span>
            </span>

            {/* Address - Desktop only */}
            <span className="hidden lg:flex items-center gap-2 whitespace-nowrap">
              <i className="fa-solid fa-location-dot text-emerald-400"></i>
              <span>
                Al Raheem Arcade, Sector 10, North Karachi
              </span>
            </span>
          </div>

          {/* Social Media - Desktop only */}
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <span className="text-slate-600">|</span>

            <div className="flex items-center gap-3 text-slate-300">
              <a
                href="#footer"
                className="hover:text-white transition"
                aria-label="Facebook"
              >
                <i className="fa-brands fa-facebook-f"></i>
              </a>

              <a
                href="#footer"
                className="hover:text-white transition"
                aria-label="Instagram"
              >
                <i className="fa-brands fa-instagram"></i>
              </a>

              <a
                href="#footer"
                className="hover:text-white transition"
                aria-label="WhatsApp"
              >
                <i className="fa-brands fa-whatsapp"></i>
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
