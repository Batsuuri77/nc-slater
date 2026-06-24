export default function AnnouncementBar() {
  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 border-b border-stone-300 transition-all duration-300
      ${scrolled ? bg-stone-800 text-[#f5f0e4] text-center text-xs py-2 tracking-widest uppercase"
    >
      Free shipping on orders over $150
    </div>
  );
}
