interface FeatureItem {
  number: string;
  title: string;
  description: string;
}

const FEATURES: FeatureItem[] = [
  {
    number: '01',
    title: 'Instant Sync',
    description:
      'Changes update across every view in real time so everyone works from the latest status.',
  },
  {
    number: '02',
    title: 'Smart Templates',
    description:
      'Start sprints, launches, or client checklists in seconds using reusable structure.',
  },
  {
    number: '03',
    title: 'Clean Reporting',
    description:
      'Spot bottlenecks early with focused weekly snapshots instead of noisy spreadsheets.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-[clamp(3.5rem,7vw,5.5rem)] scroll-mt-20">
      <div className="w-[min(100%-2rem,1120px)] mx-auto">
        <div className="max-w-[54ch] mb-10">
          <h2 className="font-display font-bold text-[clamp(1.6rem,3.5vw,2.3rem)] tracking-[-0.015em] [word-spacing:0.02em] text-[#f3f6fc] mb-2">
            Built for clarity and speed
          </h2>
          <p className="text-[#9aa6bd]">
            Everything you need to plan, track, and deliver—without heavyweight setup.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature) => (
            <article
              key={feature.number}
              className="bg-[#131a2a] hover:bg-[#192237] border border-[rgba(255,255,255,0.09)] hover:border-[#4f8cff]/35 rounded-[14px] p-[1.6rem] transition-colors duration-200"
            >
              <div
                aria-hidden="true"
                className="w-10 h-10 rounded-[10px] grid place-items-center font-bold tabular-nums bg-[#4f8cff]/14 text-[#4f8cff] mb-4"
              >
                {feature.number}
              </div>
              <h3 className="font-display font-semibold text-[1.15rem] text-[#f3f6fc] mb-1.5">
                {feature.title}
              </h3>
              <p className="text-[#9aa6bd] text-[0.95rem]">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
