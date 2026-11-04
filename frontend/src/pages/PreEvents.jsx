import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  Compass,
  FileCode2,
  HelpCircle,
  ChevronDown,
  CheckCircle2
} from 'lucide-react';

export default function PreEvents() {
  const [openFaq, setOpenFaq] = useState(0);

  // Structural placeholders for timeline roadmap (no invented event specifics)
  const roadmapStages = [
    {
      stage: '01',
      phase: 'Phase 01',
      title: 'Stage 01 Title Placeholder',
      tagline: 'Milestone / Event 01',
      description: 'Placeholder description for Stage 01. Schedule, format, curriculum, and participation criteria will be published here.',
      highlights: ['Milestone detail placeholder', 'Format / Mode detail', 'Key outcome detail'],
      timing: 'TBA',
      format: 'Format TBA'
    },
    {
      stage: '02',
      phase: 'Phase 02',
      title: 'Stage 02 Title Placeholder',
      tagline: 'Milestone / Event 02',
      description: 'Placeholder description for Stage 02. Activity flow, team requirements, and collaborative sprint guidelines will be updated.',
      highlights: ['Milestone detail placeholder', 'Format / Mode detail', 'Key outcome detail'],
      timing: 'TBA',
      format: 'Format TBA'
    },
    {
      stage: '03',
      phase: 'Phase 03',
      title: 'Stage 03 Title Placeholder',
      tagline: 'Milestone / Event 03',
      description: 'Placeholder description for Stage 03. Challenge scope, qualifier instructions, and submission deadlines will be provided.',
      highlights: ['Milestone detail placeholder', 'Format / Mode detail', 'Key outcome detail'],
      timing: 'TBA',
      format: 'Format TBA'
    }
  ];

  // Structural placeholders for pre-event workshop / track modules
  const modules = [
    {
      number: '01',
      title: 'Module / Session Title Placeholder',
      subtitle: 'Track Category Placeholder',
      description: 'Placeholder description for session curriculum, learning objectives, tools covered, or speaker information.',
      tags: ['Topic 01', 'Topic 02', 'Tools / Stack'],
      venue: 'Venue / Platform TBA',
      eligibility: 'Eligibility TBA'
    },
    {
      number: '02',
      title: 'Module / Session Title Placeholder',
      subtitle: 'Track Category Placeholder',
      description: 'Placeholder description for session curriculum, learning objectives, tools covered, or speaker information.',
      tags: ['Topic 01', 'Topic 02', 'Tools / Stack'],
      venue: 'Venue / Platform TBA',
      eligibility: 'Eligibility TBA'
    }
  ];

  // Structural placeholders for participation guidelines
  const guidelines = [
    {
      icon: Users,
      title: 'Team Composition',
      summary: 'Team Structure Guidelines',
      details: 'Placeholder for team size requirements, inter-department or inter-college rules, and registration instructions.'
    },
    {
      icon: FileCode2,
      title: 'Prerequisites & Tooling',
      summary: 'Technical Requirements',
      details: 'Placeholder for required software environments, tooling, hardware prerequisites, and repository standards.'
    },
    {
      icon: Compass,
      title: 'Evaluation Criteria',
      summary: 'Scoring & Assessment Metrics',
      details: 'Placeholder for evaluation rubrics, milestone checkpoints, submission requirements, and judging parameters.'
    }
  ];

  // Structural placeholders for FAQs
  const faqs = [
    {
      question: 'Frequently Asked Question Placeholder 01?',
      answer: 'Placeholder answer for pre-event schedule, registration timelines, and participant requirements.'
    },
    {
      question: 'Frequently Asked Question Placeholder 02?',
      answer: 'Placeholder answer for event eligibility, attendee qualifications, and prerequisite skills.'
    },
    {
      question: 'Frequently Asked Question Placeholder 03?',
      answer: 'Placeholder answer for team formation guidelines, individual registrations, and group rules.'
    },
    {
      question: 'Frequently Asked Question Placeholder 04?',
      answer: 'Placeholder answer for venue details, resource availability, and point of contact.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#071324] text-paper selection:bg-signal selection:text-white relative overflow-hidden font-body">

      {/* 1. AMBIENT LIGHTING & SUBTLE TECH GRID */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_0%,rgba(254,87,42,0.11)_0%,rgba(14,48,97,0.22)_40%,rgba(7,19,36,0.98)_80%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* 2. REFINED STICKY TOP BAR */}
      <header className="sticky top-0 z-50 bg-[#071324]/85 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-6 lg:px-8 py-3.5 transition-all">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">

          {/* Left: Back button to DELTA */}
          <Link
            to="/"
            aria-label="Back to Delta homepage"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-signal/40 px-3.5 py-1.5 text-white/90 transition-all duration-200"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-signal transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span className="font-heading text-base font-bold text-signal leading-none">{"\u03B4"}</span>
            <span className="font-space text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
              DELTA
            </span>
          </Link>

          {/* Center: Main Headline with Unique Datara Font */}
          <div className="flex items-center gap-3">
            <span className="font-datara text-base sm:text-xl font-black uppercase tracking-wider text-white">
              DATARA <span className="text-signal" style={{ color: '#fe572a' }}>'27</span>
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full border border-white/10 bg-white/[0.04] text-paper/70 font-space text-[10px] uppercase tracking-widest font-medium">
              PRE-EVENTS
            </span>
          </div>

          {/* Right: Refined Status Pill */}
          <div className="inline-flex items-center gap-2 border border-signal/30 bg-signal/[0.08] text-signal px-3 py-1 rounded-full text-xs font-space font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-signal" />
            <span className="text-[11px]">Phase: Active</span>
          </div>

        </div>
      </header>

      {/* 3. MAIN PAGE CONTENT (Clean Skeletons & Placeholders) */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-24 space-y-20">

        {/* HERO SECTION / MAIN HEADLINE */}
        <section className="relative border border-white/[0.08] bg-[#0c1a2e]/70 backdrop-blur-xl rounded-[2rem] p-7 sm:p-12 md:p-14 overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-signal/40 to-transparent" />

          <div className="relative z-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div className="space-y-4 max-w-3xl">
                {/* Micro Tagline */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.04] text-[11px] font-space font-semibold uppercase tracking-[0.2em] text-teal-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal" />
                  <span>PRE-EVENTS SKELETON</span>
                </div>

                {/* Primary Main Heading */}
                <h1 className="font-datara text-4xl sm:text-6xl md:text-7xl font-black text-white uppercase leading-[1.05] tracking-wide">
                  DATARA <span className="text-signal" style={{ color: '#fe572a' }}>'27</span>
                  <span className="block font-space text-2xl sm:text-4xl md:text-5xl font-bold text-paper/90 tracking-wide mt-3">
                    PRE-EVENTS
                  </span>
                </h1>

                <p className="font-space text-xs sm:text-sm text-paper/70 uppercase tracking-[0.16em] font-medium">
                  Department of Computer Science & Engineering (Data Science) · CCE
                </p>
              </div>

              {/* Status Chips */}
              <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2.5 shrink-0">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-signal/40 bg-signal/10 text-signal font-space text-xs font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal" />
                  Pre-Events Phase
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-paper/70 font-space text-xs font-medium uppercase tracking-wider">
                  <Calendar className="w-3.5 h-3.5 text-signal" />
                  Upcoming 2027
                </span>
              </div>
            </div>

            {/* Overview Statement Placeholder */}
            <div className="border-t border-white/[0.08] pt-6">
              <p className="font-body text-base md:text-lg text-paper/85 leading-relaxed max-w-4xl font-light">
                Official pre-events schedule and preparatory roadmap for <strong className="text-white font-medium">DATARA ’27</strong>. Detailed event timelines, workshop tracks, and participation announcements will appear here.
              </p>
            </div>
          </div>
        </section>

        {/* 01 / TIMELINE & ROADMAP SKELETON */}
        <section className="space-y-8">
          <div className="border-b border-white/[0.08] pb-6">
            <div className="flex items-center gap-2 text-xs font-space text-teal-300 font-bold tracking-[0.2em] uppercase mb-2">
              <span className="w-1.5 h-1.5 bg-signal rounded-full" />
              <span>01 / ROADMAP</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
              <h2 className="font-space text-2xl sm:text-3xl md:text-4xl font-bold text-white uppercase tracking-wider">
                Pre-Events Timeline
              </h2>
              <span className="text-xs font-space uppercase tracking-widest text-paper/50 font-medium">
                Stage Sequence
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roadmapStages.map((stage, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col justify-between p-7 rounded-3xl border border-white/[0.08] bg-[#0c1a2e]/60 backdrop-blur-md hover:border-signal/40 hover:-translate-y-1 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.25)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-space text-xs font-bold text-signal tracking-[0.2em] uppercase">
                      STAGE {stage.stage}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-space font-medium tracking-wide uppercase bg-white/[0.04] text-paper/70 border border-white/10">
                      {stage.format}
                    </span>
                  </div>

                  <h3 className="font-space text-xl font-bold text-white uppercase mb-2 tracking-wide group-hover:text-signal transition-colors duration-200">
                    {stage.title}
                  </h3>

                  <p className="font-body text-xs leading-relaxed text-paper/75 font-light mb-6">
                    {stage.description}
                  </p>

                  <div className="space-y-2 mb-6 border-t border-white/[0.06] pt-4">
                    {stage.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-paper/80 font-light">
                        <CheckCircle2 className="w-3.5 h-3.5 text-signal shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-space text-paper/60 uppercase tracking-wider font-medium">
                  <span className="inline-flex items-center gap-1.5 text-paper/75">
                    <Clock className="w-3.5 h-3.5 text-signal" />
                    {stage.timing}
                  </span>
                  <span className="text-signal/90 font-semibold">{stage.phase}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 02 / SESSIONS MODULES SKELETON */}
        <section className="space-y-8">
          <div className="border-b border-white/[0.08] pb-6">
            <div className="flex items-center gap-2 text-xs font-space text-teal-300 font-bold tracking-[0.2em] uppercase mb-2">
              <span className="w-1.5 h-1.5 bg-signal rounded-full" />
              <span>02 / MODULES & SESSIONS</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
              <h2 className="font-space text-2xl sm:text-3xl md:text-4xl font-bold text-white uppercase tracking-wider">
                Pre-Event Modules
              </h2>
              <span className="text-xs font-space uppercase tracking-widest text-paper/50 font-medium">
                Structure
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modules.map((m, idx) => (
              <div
                key={idx}
                className="group border border-white/[0.08] bg-[#0c1a2e]/60 backdrop-blur-md rounded-3xl p-8 flex flex-col justify-between gap-6 hover:border-signal/40 hover:-translate-y-1 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.25)]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-space text-xs font-bold text-signal tracking-[0.2em] uppercase">
                      MODULE {m.number}
                    </span>
                    <span className="text-[11px] font-space font-medium tracking-wide uppercase px-2.5 py-1 rounded-full bg-teal/20 text-teal-300 border border-teal/40">
                      {m.subtitle}
                    </span>
                  </div>

                  <h3 className="font-space text-2xl font-bold text-white uppercase tracking-wide group-hover:text-signal transition-colors duration-200">
                    {m.title}
                  </h3>

                  <p className="font-body text-sm leading-relaxed text-paper/75 font-light">
                    {m.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {m.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg text-xs font-space font-medium text-paper/80 bg-white/[0.04] border border-white/[0.08]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-5 border-t border-white/[0.08] text-xs font-space text-paper/65 uppercase tracking-wider font-medium">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-signal shrink-0" />
                    <span className="truncate">{m.venue}</span>
                  </div>
                  <div className="flex items-center gap-2 justify-end">
                    <Users className="w-3.5 h-3.5 text-signal shrink-0" />
                    <span className="truncate">{m.eligibility}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 03 / PARTICIPATION GUIDELINES SKELETON */}
        <section className="space-y-8">
          <div className="border-b border-white/[0.08] pb-6">
            <div className="flex items-center gap-2 text-xs font-space text-teal-300 font-bold tracking-[0.2em] uppercase mb-2">
              <span className="w-1.5 h-1.5 bg-signal rounded-full" />
              <span>03 / PARTICIPATION</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
              <h2 className="font-space text-2xl sm:text-3xl md:text-4xl font-bold text-white uppercase tracking-wider">
                Participation Standards
              </h2>
              <span className="text-xs font-space uppercase tracking-widest text-paper/50 font-medium">
                Guidelines
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guidelines.map((item, idx) => (
              <div
                key={idx}
                className="group p-7 rounded-3xl border border-white/[0.08] bg-[#0c1a2e]/60 backdrop-blur-md hover:border-signal/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl border border-white/10 bg-white/[0.03] group-hover:border-signal/40 group-hover:bg-signal/10 flex items-center justify-center mb-6 text-signal transition-colors duration-200">
                  <item.icon strokeWidth={1.75} className="w-6 h-6" />
                </div>
                <h4 className="font-space text-lg font-bold text-white uppercase tracking-wide mb-1.5">
                  {item.title}
                </h4>
                <div className="text-xs font-space font-semibold text-signal uppercase tracking-wider mb-3">
                  {item.summary}
                </div>
                <p className="font-body text-xs text-paper/75 leading-relaxed font-light">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 04 / FAQ SKELETON */}
        <section className="space-y-8">
          <div className="border-b border-white/[0.08] pb-6">
            <div className="flex items-center gap-2 text-xs font-space text-teal-300 font-bold tracking-[0.2em] uppercase mb-2">
              <span className="w-1.5 h-1.5 bg-signal rounded-full" />
              <span>04 / INQUIRIES & FAQS</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
              <h2 className="font-space text-2xl sm:text-3xl md:text-4xl font-bold text-white uppercase tracking-wider">
                Frequently Asked Questions
              </h2>
              <span className="text-xs font-space uppercase tracking-widest text-paper/50 font-medium">
                FAQs
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-white/[0.08] bg-[#0c1a2e]/60 rounded-2xl overflow-hidden backdrop-blur-md transition-colors duration-200 hover:border-white/20"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <HelpCircle className="w-4 h-4 text-signal shrink-0" />
                      <span className="font-space text-base font-bold text-white uppercase tracking-wide">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-paper/60 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-signal' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm font-body text-paper/75 leading-relaxed font-light border-t border-white/[0.04]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 05 / ANNOUNCEMENTS & REGISTRATION CTA SKELETON */}
        <section className="relative border border-white/[0.1] bg-gradient-to-br from-[#0c1a2e] via-[#091526] to-[#071324] rounded-3xl p-8 sm:p-12 md:p-14 text-center space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-28 bg-signal/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <span className="font-space text-[11px] text-teal-300 font-semibold tracking-[0.2em] uppercase">
              // REGISTRATION & ANNOUNCEMENTS
            </span>

            <h2 className="font-space text-2xl sm:text-3xl md:text-4xl font-bold text-white uppercase tracking-wider">
              DATARA <span className="text-signal" style={{ color: '#fe572a' }}>'27</span> Pre-Events
            </h2>

            <p className="font-body text-sm md:text-base text-paper/80 leading-relaxed font-light">
              Registration links, submission portals, and schedule announcements will be published here once released by the DELTA organizing committee.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] text-paper/50 px-6 py-3 font-space text-xs font-semibold uppercase tracking-wider cursor-default">
                <span className="w-1.5 h-1.5 rounded-full bg-signal" />
                Registrations Opening Soon
              </span>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-signal bg-signal hover:bg-signal/90 text-white px-6 py-3 font-space text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-[0_4px_20px_rgba(254,87,42,0.3)] hover:-translate-y-0.5"
              >
                Contact Organizers
              </Link>
            </div>
          </div>
        </section>

      </main>

      {/* 4. FOOTER */}
      <footer className="relative z-10 border-t border-white/[0.08] py-8 px-6 text-center">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-space text-xs text-paper/60 uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <span className="text-signal text-base font-bold">{"\u03B4"}</span>
            <span className="text-white font-bold">DELTA CCE</span>
            <span className="text-white/20">|</span>
            <span className="text-teal-300">DATARA '27</span>
          </div>
          <p className="font-normal text-paper/50">
            Department of Computer Science & Engineering (Data Science)
          </p>
        </div>
      </footer>

    </div>
  );
}
