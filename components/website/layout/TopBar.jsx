export default function TopBar() {
  return (
    <div className={"bg-brand-dark text-slate-200 text-xs sm:text-sm border-b border-slate-800"}>
      <div className={"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2"}>
        <div className={"flex flex-wrap items-center gap-4 sm:gap-16"}>
          <span className={"flex items-center gap-2"}>
            <i className={"fa-solid fa-phone-volume text-brand-gold"}></i>
            <span>Central Helpline: <strong className={"text-white"}>0330-2262264 / 0333-3559144
</strong></span>
          </span>
          <span className={"hidden md:flex items-center gap-2"}>
            <i className={"fa-solid fa-envelope text-blue-400"}></i>
            <span>kokanhelpfoundation66@gmail.com</span>
          </span>
          <span className={"hidden lg:flex items-center gap-2"}>
            <i className={"fa-solid fa-location-dot text-emerald-400"}></i>
            <span>Al Raheem Arcade, Sector 10, North Karachi</span>
          </span>
        </div>
        <div className={"flex items-center gap-4"}>
          <span className={"text-slate-600"}>|</span>
          <div className={"flex items-center gap-3 text-slate-300"}>
            <a href={"#footer"} className={"hover:text-white transition"} aria-label={"Facebook"}><i className={"fa-brands fa-facebook-f"}></i></a>
            <a href={"#footer"} className={"hover:text-white transition"} aria-label={"Instagram"}><i className={"fa-brands fa-instagram"}></i></a>
            <a href={"#footer"} className={"hover:text-white transition"} aria-label={"WhatsApp"}><i className={"fa-brands fa-whatsapp"}></i></a>
          </div>
        </div>
      </div>
    </div>
  );
}
