import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-white">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <img
          src="https://tse1.mm.bing.net/th/id/OIP.88MG5m_TftT2ETp_OdtWzwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
          className="h-10"
        />

        <button onClick={() => setOpen(true)} className="space-y-1">
          <span className="block w-8 h-[2px] bg-black" />
          <span className="block w-8 h-[2px] bg-black" />
          <span className="block w-8 h-[2px] bg-black" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center">
          <nav className="text-white text-xl space-y-6">
            {["Home", "Artists", "Stories", "Gallery"].map((item) => (
              <button key={item} onClick={() => setOpen(false)} className="block">
                {item}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
