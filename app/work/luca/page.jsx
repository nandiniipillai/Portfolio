'use client';

import Image from 'next/image';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';
import { motion } from 'framer-motion';
import CaseStudyShell from '@/components/CaseStudyShell';
import { Section, Prose, SubList, PullQuote } from '@/components/CaseBits';
import SlideFigure from '@/components/SlideFigure';
import ScrollReveal from '@/components/ScrollReveal';
import CaseStudyNav from '@/components/CaseStudyNav';
import { ISSCoreStrip } from '@/components/ISSDesignSystem';
import LucaTokenSystem from '@/components/LucaTokenSystem';

const ACCENT = '#F0576B';

// Dark browser chrome for every LUCA product shot. LUCA is a light UI, but on a
// black editorial page light chrome turns each screenshot into a glaring white
// slab, and it clashed with the walkthrough (which is forced dark by its
// pillarbox). One dark frame unifies the stills with the video and reads as
// "the product in a dark browser". `aspect` is the shot's EXACT ratio so
// object-cover shows the whole crop uncut — feed feature-focused crops, never
// whole shrunk pages.
function BrowserShot({ src, alt, url, aspect = '16/10', pos = 'center', priority = false }) {
  return (
    <div className="w-full rounded-xl md:rounded-2xl overflow-hidden border border-white/[0.14] bg-[#0f0f12] shadow-2xl">
      <div className="flex items-center gap-1 px-2.5 py-2 bg-[#1a1a1e] border-b border-white/[0.06]">
        <span className="flex gap-1" aria-hidden="true">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F57]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#28C840]" />
        </span>
        {url && (
          <span className="mx-auto text-[10px] text-fog bg-white/[0.06] rounded-full px-2 py-0.5">
            {url}
          </span>
        )}
      </div>
      <div className="relative w-full" style={{ aspectRatio: aspect }}>
        <Zoom>
          <Image
            src={src}
            alt={alt || ''}
            fill
            sizes="(max-width: 768px) 100vw, 900px"
            priority={priority}
            className="object-cover"
            style={{ objectPosition: pos }}
          />
        </Zoom>
      </div>
    </div>
  );
}

// One design decision: product shot on one side, scannable pointers on the other.
// `points` are the decision as short bullets (built to be skimmed, not read as
// prose); `why` is a single one-line rationale under them.
function DecisionRow({ label, points, why, imgSide = 'left', media }) {
  const mediaCol = <ScrollReveal>{media}</ScrollReveal>;
  const text = (
    <ScrollReveal>
      <div className="space-y-3">
        <div className="text-[11px] tracking-[0.24em] uppercase text-ash">Design decision</div>
        <h3 className="font-heading tracking-tightest text-silver text-xl md:text-2xl leading-tight">
          {label}
        </h3>
        <ul className="space-y-2 mt-1">
          {points.map((p, i) => (
            <li key={i} className="pl-5 relative text-fog text-sm md:text-base leading-relaxed">
              <span
                className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full"
                style={{ background: ACCENT }}
                aria-hidden="true"
              />
              {p}
            </li>
          ))}
        </ul>
        {why && (
          <p className="text-fog text-sm leading-relaxed pt-1">
            <span className="text-[11px] tracking-[0.24em] uppercase mr-2" style={{ color: ACCENT }}>Why</span>
            {why}
          </p>
        )}
      </div>
    </ScrollReveal>
  );
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center py-8 md:py-10 border-t border-white/[0.06] first:border-t-0">
      {imgSide === 'left' ? (
        <>
          {mediaCol}
          {text}
        </>
      ) : (
        <>
          {text}
          {mediaCol}
        </>
      )}
    </div>
  );
}

// Two real workshop photos fanned side by side like pinned prints — a short,
// wide collage so it sits level with the (short) workshops text instead of
// towering beside it. Negative horizontal margins do the overlap so it reflows
// safely. Zoomable — the sticky-note detail is legible on click, not at size.
function WorkshopCollage() {
  return (
    <ScrollReveal className="md:pt-1">
      <div className="relative flex justify-center items-start max-w-[380px] mx-auto md:max-w-none">
        <figure className="w-[52%] mt-8 -mr-[5%] rounded-xl overflow-hidden border border-white/[0.1] shadow-2xl -rotate-3">
          <Zoom>
            <Image
              src="/assets/luca/workshop-board.jpg"
              alt="A START / IMPROVE / CONTINUE board of sticky notes answering “how can we make students feel more welcome?” — a scenario that was never about careers"
              width={1080}
              height={1350}
              sizes="(max-width: 768px) 46vw, 230px"
              className="w-full h-auto"
            />
          </Zoom>
        </figure>
        <figure className="w-[54%] -ml-[5%] relative z-10 rounded-xl overflow-hidden border border-white/[0.16] shadow-2xl rotate-[3deg]">
          <Zoom>
            <Image
              src="/assets/luca/workshop-wall.jpg"
              alt="Students standing at a whiteboard covered in affinity-mapped sticky notes during a scenario workshop"
              width={1280}
              height={1600}
              sizes="(max-width: 768px) 48vw, 240px"
              className="w-full h-auto"
            />
          </Zoom>
        </figure>
      </div>
      <p className="mt-6 text-center font-hand text-xl text-fog/80 -rotate-1">
        Scenario workshops with students and staff.
      </p>
    </ScrollReveal>
  );
}

// Front-loaded summary: role (who did what), scope (the honest numbers), and the
// outcome — so a scanner gets all three before reading 2,000 words.
const GLANCE = [
  ['My role', 'Sole product designer. I ran the student and staff research, synthesised it, and owned the design end to end.'],
  ['Scope', '6 functional areas and 19 features, cut to a focused v1 across 5–6 research and usability rounds.'],
  ['Outcome', 'Shipped to a student body of 16,000+, and adopted by the students shut out of the careers service it was built to relieve.'],
];

function AtAGlance() {
  return (
    <section className="px-5 md:px-10">
      <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 border-y border-white/[0.08] py-8 md:py-10">
        {GLANCE.map(([label, body]) => (
          <ScrollReveal key={label}>
            <div className="text-[11px] tracking-[0.24em] uppercase mb-2" style={{ color: ACCENT }}>
              {label}
            </div>
            <p className="text-fog text-sm md:text-base leading-relaxed">{body}</p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

// The IA insight drawn, not just told: one uploaded role feeds every tool. The
// middle arrow is desktop-only; on mobile the grid collapses so the spine sits
// on top of the four nodes it feeds.
const SPINE_NODES = [
  ['CV optimiser', 'Rewrites against the role’s exact keywords.'],
  ['Cover letter optimiser', 'Argues for this job, not a generic one.'],
  ['Interview modes', 'Practice scaled to the role and the student’s confidence.'],
  ['Employer insight', 'How this employer runs interviews — surfaced once one lands.'],
];

function JdSpineDiagram() {
  return (
    <ScrollReveal>
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 md:p-8">
        <div className="grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.15fr)] gap-6 md:gap-0 items-center">
          <div
            className="rounded-xl border p-5"
            style={{ borderColor: `${ACCENT}55`, background: `${ACCENT}0f` }}
          >
            <div className="text-[11px] tracking-[0.24em] uppercase" style={{ color: ACCENT }}>
              The spine
            </div>
            <div className="font-heading tracking-tightest text-silver text-xl md:text-2xl mt-1">
              Job description
            </div>
            <p className="text-fog text-sm mt-2 leading-relaxed">
              Uploaded first, and mandatory. Parsed once into a role summary and the skills
              the role rewards.
            </p>
          </div>
          <div className="hidden md:flex items-center justify-center px-6" aria-hidden="true">
            <span className="text-3xl leading-none" style={{ color: ACCENT }}>→</span>
          </div>
          <div className="md:hidden flex justify-center" aria-hidden="true">
            <span className="text-2xl leading-none" style={{ color: ACCENT }}>↓</span>
          </div>
          <div className="space-y-3">
            {SPINE_NODES.map(([n, d]) => (
              <div
                key={n}
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-3 border-l-2"
                style={{ borderLeftColor: ACCENT }}
              >
                <div className="text-silver text-sm md:text-base font-medium">{n}</div>
                <div className="text-fog text-xs md:text-sm mt-0.5 leading-relaxed">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

// Illustrative legend for the transparency pillar — a real product capture of the
// RAG ratings was not available, so this shows the rating system rather than
// claiming a screenshot proves it.
const RAG = [
  ['#F0576B', 'Red', 'Needs work'],
  ['#F5B14C', 'Amber', 'Could be stronger'],
  ['#34D399', 'Green', 'Strong'],
];

function RagLegend() {
  return (
    <ScrollReveal>
      <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 md:p-6">
        <div className="text-[11px] tracking-[0.24em] uppercase text-ash mb-4">
          The rating system
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {RAG.map(([c, name, meaning]) => (
            <div key={name} className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-4 py-3">
              <span className="w-3 h-3 rounded-full shrink-0" style={{ background: c }} aria-hidden="true" />
              <span className="text-silver text-sm font-medium">{name}</span>
              <span className="text-fog text-xs md:text-sm ml-auto">{meaning}</span>
            </div>
          ))}
        </div>
        <p className="text-fog/70 text-sm mt-4 leading-relaxed">
          Colour-coded ratings replaced walls of AI prose — students see what needs attention,
          and why, before they engage.
        </p>
      </div>
    </ScrollReveal>
  );
}

const RESULTS = [
  {
    num: '01',
    phase: 'Adopted',
    headline: 'Students blocked from careers appointments started using LUCA and called it “resourceful”.',
    support:
      'Hard conversion numbers stayed with the university, but the behavioural signal was clear.',
  },
  {
    num: '02',
    phase: 'Reported',
    headline: 'Careers staff reported “a significant number of people getting benefits out of it”.',
    support:
      'They wanted help with overflow demand, not a replacement, and that is what shipped.',
  },
  {
    num: '03',
    phase: 'Permanent',
    headline: 'Testing participants said they would use it as a permanent solution.',
    support: 'The overflow demand found a home.',
  },
];

export default function LucaPage() {
  return (
    <>
      {/* Outside the motion.div on purpose: its `filter` animation makes it the
          containing block for position:fixed, which would break the fixed rail. */}
      <CaseStudyNav accent={ACCENT} />
      <motion.div initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 0.5 }}>
      <CaseStudyShell
        slug="luca"
        index="02"
        accent={ACCENT}
        title="LUCA"
        oneLiner="An AI careers coach for Lancaster University students."
        meta={[
          ['Role', 'Sole Product Designer'],
          ['Team', ['Product Manager', 'Front-end + back-end', 'Design engineers']],
          ['Company', ['ISS Innovation Hub', 'Lancaster University']],
          ['Status', 'Adopted by students & staff'],
        ]}
      >
        {/* 1. Hero — the live product */}
        <section className="py-8 md:py-12 px-5 md:px-10">
          <ScrollReveal>
            <div className="mx-auto max-w-6xl">
              <BrowserShot
                src="/assets/luca/redesign-home.png"
                alt="LUCA home — paste a job description to set up the CV, cover letter and interview practice for it, a list of active applications with progress per tool, and the next step for BlackRock"
                aspect="1920/1080"
                priority
              />
              <p className="mt-3 text-[11px] tracking-[0.24em] uppercase text-ash text-center">
                One uploaded role, and every tool hanging off it · redesigned screens
              </p>
            </div>
          </ScrollReveal>
        </section>

        {/* At a glance — role, scope, outcome, up front */}
        <AtAGlance />

        {/* 2. Problem */}
        <Section title="Lancaster’s careers service was drowning, and ChatGPT was catching the overflow">
          <Prose>
            The human careers service was chronically oversubscribed, and the university’s
            existing tool, Smart Statement, had quietly been abandoned — ChatGPT did more, and
            many students were outsourcing entire applications to it.
          </Prose>
          <PullQuote>
            How might we design an AI careers tool that serves students without
            undermining the professionals, the institution, or the student’s own voice?
          </PullQuote>
        </Section>

        {/* 3. The failure story — Smart Statement */}
        <Section title="Before LUCA, students had Smart Statement, and most had stopped using it" tone="sunken">
          <Prose>
            Lancaster’s existing careers tool only tailored CVs and cover letters with basic
            templates. The interface felt like a university portal: dense forms, no guidance,
            no coaching. You uploaded a document, waited, and got a templated response.
          </Prose>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <SlideFigure
              src="/assets/luca/smart-statement-1.png"
              alt="Smart Statement, the old Lancaster careers tool"
              aspect="1512/982"
              caption="Smart Statement — the tool students abandoned for ChatGPT."
            />
            <SlideFigure
              src="/assets/luca/smart-statement-2.png"
              alt="Smart Statement output generation screen"
              aspect="1512/982"
              caption="Template-based output — no coaching, no skills built."
            />
          </div>
        </Section>

        {/* 4. Three-way tension */}
        <Section title="The careers problem surfaced in workshops that were never about careers">
          <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-14 items-center">
            <div className="space-y-6">
              <Prose>
                I ran hypothetical-scenario workshops with students and staff covering everyday
                situations, from exam prep to campus navigation, then synthesised what surfaced.
                The careers pain surfaced loudest, and it exposed three voices pulling in
                different directions.
              </Prose>
              <div className="space-y-3">
                {[
                  ['Students', '“We don’t want to completely rely on them, but we don’t have any other means.”'],
                  ['Careers staff', 'Wanted help with overflow demand — explicitly not a replacement.'],
                  ['The institution', 'Feared shipping “just another AI” would look hypocritical next to its anti-AI academic policies.'],
                ].map(([who, quote]) => (
                  <div
                    key={who}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-3 border-l-2"
                    style={{ borderLeftColor: ACCENT }}
                  >
                    <div className="text-[11px] tracking-[0.24em] uppercase mb-1" style={{ color: ACCENT }}>
                      {who}
                    </div>
                    <p className="text-fog text-sm md:text-base leading-relaxed">{quote}</p>
                  </div>
                ))}
              </div>
            </div>
            <WorkshopCollage />
          </div>
        </Section>

        {/* 5. The bet */}
        <Section title="We dropped output generation, the one feature students said they wanted" tone="sunken">
          <Prose>
            Market mapping showed every competitor optimised outputs without teaching skills,
            and none integrated with institutional careers services. So LUCA competes on
            learning and integration, not output quality. You can fool a CV screen with
            generated content, but you cannot fool the interview.
          </Prose>
          <p className="text-silver font-medium mt-6">Three pillars shaped every decision</p>
          <SubList items={[
            'Guidance over generation — LUCA coaches, it never writes for you, and version control shows learning over time.',
            'Transparency by design — red, amber and green ratings make AI feedback legible and contestable.',
            'Institutional integration — post-interview human coaching, quarterly audits, no AI training mode.',
          ]} />
          <RagLegend />
        </Section>

        {/* 6. Constraints as the brief */}
        <Section title="UK GDPR and safeguarding became the brief, not the blockers">
          <SubList items={[
            'No-training mode, a 30-day auto-purge and quarterly bias audits shaped almost every major decision.',
            'Treating them as the brief, not the blockers, is what made LUCA defensible to a wary institution.',
            'The most contested feature, AI interview simulation, was won with arithmetic: five or six interviews per student across thousands of students can never fit through a human booking system.',
          ]} />
          <div className="mx-auto max-w-3xl mt-8">
            <BrowserShot
              src="/assets/luca/redesign-interview-report.png"
              alt="Interview report — an overall score of 74, Strong, a summary, five competencies compared with the previous interview, what worked and ways to strengthen, and a score for each answer"
              aspect="1920/1285"
            />
            <p className="mt-3 text-fog/70 text-sm">
              The coaching output a simulated interview produces — the payoff the arithmetic was arguing for.
            </p>
          </div>
        </Section>

        {/* 7. Key design decisions */}
        <Section title="Key design decisions" tone="sunken">
          <Prose>
            Every decision below answers the same question: how does the product help a student
            build the skill, rather than hand them the output? They all hang off one information
            architecture call — the uploaded job description is the spine.
          </Prose>
          <div className="mt-8">
            <JdSpineDiagram />
          </div>
          <div className="mt-6">
            <DecisionRow
              label="The uploaded job description became the spine"
              points={[
                'Paste a role and LUCA parses it into a plain-language summary plus the skills that role rewards.',
                'Every downstream tool — CV optimiser, cover letter optimiser, interview modes — works against that one parsed role.',
                'The upload is a mandatory first step; tools stay disabled until it is provided.',
              ]}
              why="Students who skipped the upload got generic feedback. Parsing the role once keeps everything after it specific."
              imgSide="left"
              media={
                <BrowserShot
                  src="/assets/luca/redesign-overview.png"
                  alt="Application overview for BlackRock — the parsed role with its tags, the next step, and every tool for this application (CV, cover letter, employer insights, practice questions, mock interviews) with its progress"
                  aspect="1920/1080"
                />
              }
            />
            <DecisionRow
              label="A checklist instead of a wall of feedback"
              points={[
                'Open-ended tasks broken into small, completable steps.',
                'Progress shown as a task count and a bar per section, not a page of AI prose.',
                'Coach-not-writer framing, with version control that shows learning over time.',
              ]}
              why="Students treated AI output as final. A checklist makes the work theirs to complete."
              imgSide="right"
              media={
                <BrowserShot
                  src="/assets/luca/redesign-cv-optimiser.png"
                  alt="CV optimiser — 12 of 27 tasks done, CV sections with a progress bar each, Skills to highlight expanded into tick-off tasks, and a keyword check against the role"
                  aspect="1920/1080"
                />
              }
            />
            <DecisionRow
              label="Interview modes named for what students actually do"
              points={[
                'Abstract labels renamed to concrete use cases: Real, Training, graduate video practice.',
                'Each mode carries a one-line description of when to use it.',
              ]}
              why="The old labels confused people. Picking a practice mode should not need decoding first."
              imgSide="left"
              media={
                <BrowserShot
                  src="/assets/luca/redesign-interview-setup.png"
                  alt="New mock interview — choose Training, Real, Quick round or Graduate video submission, each with a one-line description of when to use it"
                  aspect="1920/1080"
                />
              }
            />
            <DecisionRow
              label="Employer intelligence fires after the interview lands"
              points={[
                'Deep employer research was front-loaded at the application stage — students pushed back.',
                'Re-sequenced to fire only after an interview lands: depth on demand.',
              ]}
              why="“Once I land an interview, it is important for me to understand how they take interviews.” — student"
              imgSide="right"
              media={
                <BrowserShot
                  src="/assets/luca/redesign-employer-insights.png"
                  alt="Employer insights for BlackRock — the role, the company, starting salaries against comparable employers, the office location and the sources it was read from"
                  aspect="1920/1502"
                />
              }
            />
          </div>
        </Section>

        {/* 8. How it was built */}
        <Section title="A verbal pitch and a quick prototype killed weak features fast">
          <Prose>
            We started with six functional areas and nineteen features, then pruned across five
            to six iteration rounds with students and careers staff in the loop. I would pitch a
            feature verbally, turn it into a quick prototype with AI tools like Google Stitch,
            and watch people use it. I used AI the same way LUCA uses it with students, as an
            assistant that accelerates, never a replacement that generates.
          </Prose>
          <PullQuote>
            Helping students make themselves a suitable candidate, instead of making the
            application suitable for the job.
          </PullQuote>
        </Section>

        {/* 8b. Design system — LUCA's own token system from the LUCA Figma file
            (Style Kit page), built on iLancaster's. The only design-system section. */}
        <Section title="One shared system, adapted for the web" tone="sunken">
          <Prose>
            LUCA didn&apos;t start from a blank file. It was built on the design system
            from iLancaster, the university&apos;s student app, which by then was the shared
            foundation for every ISS Innovation Hub product.
          </Prose>
          <Prose>
            But iLancaster is a mobile app, and LUCA was a web platform built from
            scratch, so the system had to be adapted rather than copied.
          </Prose>
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 md:p-7 flex flex-col">
                <div className="text-[11px] tracking-[0.24em] uppercase text-ash mb-4">Inherited</div>
                <ISSCoreStrip />
                <ul className="mt-4 space-y-2 text-fog text-sm md:text-base leading-relaxed">
                  <li>Lancaster red for every primary action</li>
                  <li>The primary palette, extended into full ramps</li>
                  <li>Effra as the brand typeface</li>
                </ul>
                <p className="mt-auto pt-6 text-ash text-xs leading-relaxed">
                  iLancaster&apos;s primary colours, LUCA&apos;s starting point.
                </p>
              </div>
              <div
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 md:p-7 border-l-2"
                style={{ borderLeftColor: ACCENT }}
              >
                <div className="text-[11px] tracking-[0.24em] uppercase mb-4" style={{ color: ACCENT }}>
                  Adapted for LUCA
                </div>
                <ul className="space-y-2 text-fog text-sm md:text-base leading-relaxed">
                  <li>A desktop layout — a wide dashboard in place of the mobile tab bar</li>
                  <li>Progress cards tracking CV, cover letter and mock interview per application</li>
                  <li>Task checklists with a count beside every bar, never a percentage alone</li>
                  <li>Status as an icon and a word, never colour alone</li>
                </ul>
              </div>
            </div>
          </ScrollReveal>
          <Prose>
            Instead of inventing a palette, I took iLancaster&apos;s colours, Lancaster red
            among them, as the base of a four-layer token system: base, semantic colour,
            semantic type and component, 434 variables in all.
          </Prose>
          <LucaTokenSystem />
        </Section>

        {/* 9. Deliberate cuts */}
        <Section title="What I traded away, on purpose">
          <SubList items={[
            'Output generation, the one feature students said they wanted',
            'Nineteen features down to the shipped v1, pruned across five to six iteration rounds',
            'Deep employer research at the application stage, re-sequenced to fire after an interview lands',
            'An AI training mode, ruled out by the institutional integration pillar',
          ]} />
          <Prose>
            LUCA taught me that the most important design decisions were about where the product
            stops.
          </Prose>
        </Section>

        {/* 10. Walkthrough — capped at the recording's native 1350px so it never upscales */}
        <section className="py-6 md:py-10 px-5 md:px-10">
          <div className="mx-auto max-w-5xl">
            <ScrollReveal as="h2" className="font-heading tracking-tightest text-silver text-3xl md:text-5xl mb-8 md:mb-12">
              See LUCA in motion
            </ScrollReveal>
            <Prose>
              The full flow in the redesigned screens, from job description upload through the
              CV and cover letter optimisers to interview practice.
            </Prose>
          </div>
          <ScrollReveal>
            <div className="mx-auto max-w-[1350px] mt-8">
              {/* Tour of the redesigned Figma screens (1920×1080), rendered as a calm
                  camera pass over each screen. No URL in the chrome: this design is not
                  what is live on luca.lancaster.ac.uk. */}
              <div className="w-full rounded-xl md:rounded-2xl overflow-hidden border border-white/[0.14] bg-black shadow-2xl">
                <div className="flex items-center gap-1 px-2.5 py-2 bg-[#1a1a1e] border-b border-white/[0.06]">
                  <span className="flex gap-1" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F57]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FEBC2E]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#28C840]" />
                  </span>
                </div>
                <video
                  src="/assets/luca/walkthrough.mp4"
                  poster="/assets/luca/walkthrough-poster.jpg"
                  aria-label="Tour of the redesigned LUCA screens: home, application overview, employer insights, CV and cover letter optimisers, practice questions, mock interviews, a live question with feedback, and the interview report"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  className="block w-full h-auto bg-black"
                />
              </div>
              <div className="mt-5 text-center">
                <a
                  href="https://www.figma.com/proto/ZVMY2hXhECLwtr3vCR8TpC/Lancaster-University-Careers-Assistant--LUCA-?node-id=4380-7809&p=f&scaling=scale-down&content-scaling=fixed&page-id=10%3A4627&starting-point-node-id=4381%3A8608&show-proto-sidebar=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-silver border border-white/[0.18] rounded-full px-4 py-2 hover:border-white/40 transition-colors motion-reduce:transition-none"
                >
                  Try the prototype yourself in Figma
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 11. The result */}
        <Section title="Students shut out of appointments finally had somewhere real to go" tone="sunken">
          <div className="space-y-0 divide-y divide-white/[0.06]">
            {RESULTS.map((row) => (
              <ScrollReveal key={row.num}>
                <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 md:gap-10 py-8 md:py-10">
                  <div>
                    <span
                      className="font-heading tracking-tightest leading-none"
                      style={{ color: ACCENT, fontSize: 'clamp(36px, 4vw, 56px)', letterSpacing: '-0.04em' }}
                    >
                      {row.num}
                    </span>
                    <div className="text-[11px] tracking-[0.24em] uppercase text-ash mt-2">
                      {row.phase}
                    </div>
                  </div>
                  <div>
                    <p className="font-heading tracking-tight text-silver text-xl md:text-2xl leading-tight">
                      {row.headline}
                    </p>
                    <p className="text-fog text-base md:text-lg leading-relaxed mt-3 max-w-2xl">
                      {row.support}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <PullQuote>
            The biggest surprise: our hardest problem was never usability. It was students
            either over-trusting the AI or dismissing it completely.
          </PullQuote>
        </Section>

        {/* 12. What I learned */}
        <Section title="What I learned">
          <SubList items={[
            'Designing AI products means designing for appropriate trust. Copy, framing, feedback and feature boundaries all calibrate it.',
            'Institutional constraints are not blockers, they are the brief. GDPR and safeguarding shaped LUCA’s most defensible decisions.',
            'What a product refuses to do matters as much as what it does. LUCA coaches, it never generates, and it hands students back to humans at the moments that matter.',
            'Build on the institution’s own design language. Starting from iLancaster’s colours made LUCA feel like the University’s product from the first screen.',
            'Next time: set team-level must-haves up front with the PM and engineers, instead of negotiating scope round by round.',
          ]} />
        </Section>
      </CaseStudyShell>
      </motion.div>
    </>
  );
}
