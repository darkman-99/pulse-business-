export function Hero() {
  return (
    <section className="pt-[clamp(4rem,10vw,7.5rem)] pb-[clamp(3.5rem,8vw,5.5rem)] text-center">
      <div className="w-[min(100%-2rem,1120px)] mx-auto">
        <span className="inline-block px-3 py-1 mb-5 text-[0.82rem] font-semibold text-[#4f8cff] bg-[#4f8cff]/12 border border-[#4f8cff]/28 rounded-full">
          v2.4 Now Available
        </span>

        <h1 className="font-display font-bold text-[clamp(2.1rem,5.5vw,3.75rem)] leading-[1.12] tracking-[-0.02em] [word-spacing:0.02em] text-[#f3f6fc] max-w-[18ch] mx-auto [text-wrap:balance]">
          Ship faster workflows without the clutter
        </h1>

        <p className="mt-5 mb-8 mx-auto max-w-[56ch] text-[#9aa6bd] text-[clamp(1rem,2vw,1.15rem)]">
          A lightweight workspace designed to keep your team aligned, automate repetitive updates,
          and turn complex projects into clear milestones.
        </p>

        <div className="flex flex-wrap justify-center gap-3.5">
          <a
            href="#contact"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 rounded-[10px] font-semibold text-[0.95rem] bg-[#4f8cff] text-white hover:bg-[#3875ea] active:scale-[0.99] transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8cff]"
          >
            Request a Demo
          </a>
          <a
            href="#features"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 rounded-[10px] font-semibold text-[0.95rem] bg-transparent border border-[rgba(255,255,255,0.09)] text-[#f3f6fc] hover:bg-[#131a2a] active:scale-[0.99] transition-[background-color,border-color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8cff]"
          >
            Explore Features
          </a>
        </div>
      </div>
    </section>
  );
}
