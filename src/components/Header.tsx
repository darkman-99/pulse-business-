export function Header() {
  return (
    <header className="sticky top-0 z-10 backdrop-blur-md bg-[#0b0f19]/82 border-b border-[rgba(255,255,255,0.09)]">
      <div className="w-[min(100%-2rem,1120px)] mx-auto flex items-center justify-between min-h-[68px] gap-4">
        <a
          href="#"
          className="font-display font-bold text-[1.2rem] tracking-[-0.02em] text-[#f3f6fc] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8cff] rounded"
        >
          Pulse<span className="text-[#4f8cff]">.</span>
        </a>

        <nav className="flex items-center gap-6 text-[0.95rem] text-[#9aa6bd]" aria-label="Primary">
          <a
            href="#features"
            className="hidden sm:inline-block hover:text-[#f3f6fc] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8cff] rounded"
          >
            Features
          </a>
          <a
            href="#contact"
            className="hidden sm:inline-block hover:text-[#f3f6fc] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8cff] rounded"
          >
            Contact
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center min-h-[42px] px-5 py-2.5 rounded-[10px] font-semibold text-[0.95rem] bg-[#4f8cff] text-white hover:bg-[#3875ea] active:scale-[0.99] transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8cff]"
          >
            Get Started
          </a>
        </nav>
      </div>
    </header>
  );
}
