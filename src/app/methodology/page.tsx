import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Methodology | P2Transfers",
  description:
    "How I actually work: transcript-first planning, modern tools used tastefully, and PIQs that stay in your own voice. No ghostwriting, no generated essays.",
};

function Compass({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="2" />
      <circle cx="24" cy="24" r="2.5" fill="currentColor" />
      {/* Four-point star */}
      <path
        d="M24 5 L27.5 20.5 L43 24 L27.5 27.5 L24 43 L20.5 27.5 L5 24 L20.5 20.5 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Intercardinal ticks */}
      {[45, 135, 225, 315].map((deg) => {
        const a = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={24 + 14 * Math.cos(a)}
            y1={24 + 14 * Math.sin(a)}
            x2={24 + 18.5 * Math.cos(a)}
            y2={24 + 18.5 * Math.sin(a)}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

const principles = [
  {
    title: "Start with the transcript, not the dream.",
    lede: "Before we talk about where you want to go, I need to know exactly where you stand.",
    body: [
      "The first session is boring on purpose. We pull your transcript, open ASSIST, and look at the articulation agreement for your specific college, your specific target campus, and your specific major. Not a similar one. The exact one.",
      "Then we do the backward math. Major prep is sequential, so we count the terms it takes and work backward from your intended transfer term. That single calculation tells us whether your plan is real or whether it needs to change, and it is better to learn that in month one than in month ten.",
      "Most bad transfer timelines are not caused by bad grades. They are caused by a reasonable-looking schedule that quietly postponed the start of a prerequisite chain.",
    ],
  },
  {
    title: "Modern tools, used tastefully.",
    lede: "I am a CS student. It would be strange if I did not use modern tools. What matters is where they stop.",
    body: [
      "Where they genuinely help: cross-referencing requirements across five campuses at once, catching a contradiction between what a catalog says and what an articulation agreement says, turning a messy hour of conversation into an organized set of notes, and generating the uncomfortable follow-up questions that get you to the real story.",
      "Where they do not belong: your Personal Insight Questions. Not one sentence of what you submit will be written by a machine. Not by me either.",
      "Part of the reason is practical. UC readers go through thousands of these, and generated prose has a texture that is increasingly easy to spot. But the real reason is simpler. The PIQ is the only place in the entire application where you get to sound like a person instead of a row in a spreadsheet. Spending that on something a model produced wastes the one thing in the application that is actually yours.",
      "So the process is old-fashioned where it counts. I ask questions, you talk, I take notes. We find the story inside what you actually said. Then you write it, I edit it, and you rewrite it. Usually several times. That is slower than the alternative and it is the entire point.",
    ],
  },
  {
    title: "Your voice, or it does not ship.",
    lede: "I will push hard on structure and clarity. I will not put words in your mouth.",
    body: [
      "My edits are questions more often than they are rewrites. Why did that matter to you? What did you actually do, in order? What would you say if you were telling this to a friend instead of to an admissions officer?",
      "If a draft comes back sounding like me rather than you, that is a failure on my end and we redo it. An essay that is polished and hollow is worse than one that is rough and true, because the second one can be fixed.",
    ],
  },
  {
    title: "Four students, not forty.",
    lede: "The cohort is capped, and the cap is the product.",
    body: [
      "I take four students per cycle. That is not scarcity marketing, it is arithmetic. Doing this properly means reading every draft closely, knowing your transcript well enough to catch a scheduling problem before you hit it, and being reachable in the week before a deadline.",
      "You can do that for four people. You cannot do it for forty, which is why the large firms hand you a template and a rotating account manager.",
    ],
  },
  {
    title: "Everything in writing.",
    lede: "You should never have to remember what we decided on a call.",
    body: [
      "After each session you get written notes: what we decided, what changed, and what you owe me before the next one. Your course plan lives in a document you can open at any time, not in my head.",
      "This matters most in month six, when the plan has been adjusted three times and nobody remembers why. The document remembers.",
    ],
  },
];

export default function Methodology() {
  return (
    <>
      <Nav />
      <main className="pt-28 pb-20 px-6 bg-[#faf7f0] min-h-screen">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="mb-16 border-b border-[#2a1408]/10 pb-12">
            <p className="text-xs text-[#b0927a] tracking-widest uppercase mb-5">
              How I work
            </p>
            <div className="flex items-start gap-4 mb-7">
              <Compass className="w-11 h-11 text-[#c4714a] shrink-0 mt-2 hidden sm:block" />
              <h1 className="font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-semibold text-[#2a1408] leading-[0.95] tracking-tight">
                Methodology.
              </h1>
            </div>
            <p className="text-[#8a6050] text-lg leading-relaxed max-w-2xl">
              There is a lot of hand-waving in this industry, so here is the actual process,
              including the part most people avoid putting in writing: exactly where modern tools
              come in, and exactly where they stop.
            </p>
          </div>

          {/* Principles */}
          <div className="divide-y divide-[#2a1408]/10">
            {principles.map((p, i) => (
              <section key={p.title} className="py-12 grid md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-1">
                  <span className="font-serif text-[#c4714a]/40 text-2xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="md:col-span-11 max-w-3xl">
                  <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#2a1408] leading-tight mb-4">
                    {p.title}
                  </h2>
                  <p className="font-serif text-xl text-[#c4714a] leading-relaxed mb-6 italic">
                    {p.lede}
                  </p>
                  <div className="space-y-4">
                    {p.body.map((para, j) => (
                      <p key={j} className="text-[#6b4f38] leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </section>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-14 rounded-2xl bg-[#2a1408] p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#7a9e7e] animate-pulse shrink-0" />
                <span className="text-xs text-[#7a9e7e] font-medium uppercase tracking-widest">
                  Free, no commitment
                </span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#f0e8d8] leading-tight mb-3">
                Want to see if this fits?
              </h2>
              <p className="text-[#c9b8a8] text-sm leading-relaxed">
                Fifteen minutes, no pitch. Bring your transcript and your target campuses and we
                will find out quickly whether I am useful to you.
              </p>
            </div>
            <a
              href="https://calendly.com/pranavyk"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#7ab4d4] text-[#1e1208] text-sm px-7 py-3.5 font-semibold hover:bg-[#8fc4e4] transition-colors rounded-full shrink-0 text-center whitespace-nowrap"
            >
              Book 15-min call →
            </a>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
