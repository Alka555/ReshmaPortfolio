import { Metadata } from "next";
import { generatePageMetadata, personJsonLd } from "@/lib/seo";
import Image from "next/image";
import { CTABanner } from "@/components/common/cta-banner";
import { SectionHeader } from "@/components/common/section-header";
import { FadeIn } from "@/components/motion/fade-in";
import { BlurReveal } from "@/components/motion/blur-reveal";
import { Film, Feather, Sparkles, ArrowUpRight } from "lucide-react";
import React from "react";

export const metadata: Metadata = generatePageMetadata({
  title: "About Reshma Muraleedharan Tp — Content Creator & Freelancer",
  description:
    "Learn about Reshma Muraleedharan Tp — a Content Creator, creative writer, and commercial director crafting cinematic visual narratives for brands and storytelling-driven audiences.",
  path: "/about",
  keywords: ["about Reshma Muraleedharan Tp", "Content Creator biography", "commercial director", "screenwriter portfolio"],
});

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />

      <div className="container py-24 space-y-24 max-w-7xl">
        <section aria-label="About Reshma Muraleedharan Tp" className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <BlurReveal>
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-slate shadow-soft-lg bg-navy">
                <Image
                  src="/images/selfPotrait.jpeg"
                  alt="Portrait photograph of Reshma Muraleedharan Tp — Content Creator and writer"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-transparent to-transparent" />
              </div>
            </BlurReveal>
          </div>

          <div className="md:col-span-7 space-y-6">
            <BlurReveal delay={0.2}>
              <h1 className="font-heading text-4xl sm:text-4xl font-bold tracking-tight text-white leading-[1.1]">
                About Me
              </h1>
              <div className="space-y-4 pt-2 text-base text-muted-foreground leading-relaxed">
                <p>
                  I am Reshma Muraleedharan Tp, a writer who believes that every story has the power to find a special place in the human heart.
                </p>
                <p>
                  I was born and raised in Malappuram, Kerala. However, for the past six years, I have been living in Ernakulam, a city that has shaped both my personal life and my creative journey.
                </p>
                <p>
                  After completing my secondary education, I chose Commerce for my higher secondary studies. I then earned a Bachelor&apos;s degree in Mass Communication and Journalism, followed by a one year Postgraduate Diploma in Television Journalism. Later, I completed my Master&apos;s degree in Journalism and Mass Communication.
                </p>
                <p>
                  My professional journey began with an online entertainment channel, where I worked for a year as a movie news and review writer. I then moved to a film promotion company, where I gained hands on experience in creating content that connected films with audiences. I was also responsible for managing the company&apos;s website.
                </p>
                <p>
                  As my passion for writing grew, I stepped into the advertising industry. I worked as a Content Writer, creating brand stories, visual scripts, and creative content for various brands. Later, I joined another advertising agency as a Creative Head. Along with content writing, my responsibilities included leading creative ideas, coordinating shoots, client relation, managing team and developing engaging concepts.
                </p>
                <p>
                  Over the years, I have had the opportunity to work with seven different companies. Each organization played a significant role in shaping me as a writer and creative professional. Every experience taught me how to understand people more deeply, build compelling commercial narratives, and transform ideas into meaningful stories. Today, I work as a freelance writer, focusing primarily on short film scripts, creative concepts, and storytelling for branding.
                </p>
                <p>
                  To me, writing is a powerful tool. I aspire to write stories that pierce the heart.
                </p>
              </div>
            </BlurReveal>
          </div>
        </section>

        <section aria-labelledby="storyverse-heading" className="rounded-2xl border border-slate bg-navy/40 p-8 md:p-12 shadow-soft-md">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
          {/* Storyverse logo — fixed aspect ratio so it stays visible on mobile */}
          <div className="md:col-span-4">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[180px] overflow-hidden rounded-xl border border-white/10 md:max-w-none">
              <Image
                src="/images/Storyverse.jpeg"
                alt="Storyverse logo"
                fill
                sizes="(max-width: 768px) 180px, 30vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 md:col-span-8">
          <SectionHeader
            badgeTag=" My New Venture"
            title="Storyverse"
            subtitle="A universe for the stories, feelings, and characters that live within me."
          />

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              As a writer, I felt a deep desire to create a space for my thoughts, emotions, and the stories and characters that originate from within me. It was this decision that led me to create the Instagram account called &apos;Storyverse&apos;. Every single post I share through &apos;Storyverse&apos; is close to my heart. It could be a story, prose, poetry, or a review. It may or may not align with reader preferences. That is exactly why I insisted me to choosing the name &apos;Storyverse&apos;. Because I wanted a name that didn&apos;t lean toward any one specific genre.
            </p>
            <p>
              Along with this, I would also like to mention another thing. Blue is my favorite color, and that is exactly why I chose blue for the &apos;Storyverse&apos; logo.
            </p>
          </div>

          <a
            href="https://www.instagram.com/storyverse_._?igsh=NGxvaDVhY255Yjkz"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.24em] text-gold transition-colors hover:text-gold/80"
          >
            Visit Storyverse
            <ArrowUpRight className="h-4 w-4" />
          </a>
          </div>
          </div>
        </section>

        {/* <section aria-label="Creative philosophy" className="rounded-2xl border border-slate bg-navy/40 p-8 md:p-12 shadow-soft-md space-y-8">
          <SectionHeader
            badgeTag="Creative Ethos"
            title="Philosophy"
            subtitle="The guiding principles shaping every frame and every sentence."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
            <FadeIn delay={0.1} className="space-y-3">
              <div className="p-3 rounded-lg bg-gold/10 text-gold w-fit border border-gold/20">
                <Film className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-white">Cinematic Restraint</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Confidence is expressed through composition and silence — allowing light, space, and movement to carry the narrative weight.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} className="space-y-3">
              <div className="p-3 rounded-lg bg-gold/10 text-gold w-fit border border-gold/20">
                <Feather className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-white">Story Before Technology</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Equipment and technique exist to serve the emotional core of a story — never the reverse. The script leads every decision.
              </p>
            </FadeIn>

            <FadeIn delay={0.3} className="space-y-3">
              <div className="p-3 rounded-lg bg-gold/10 text-gold w-fit border border-gold/20">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-white">Authentic Human Moments</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Genuine emotion, natural light, and considered pacing create the kind of resonance that stays with audiences long after the screen fades.
              </p>
            </FadeIn>
          </div>
        </section> */}

        {/* 3. Storytelling Journey */}
        {/* <section aria-labelledby="journey-heading" className="space-y-10">
          <SectionHeader
            badgeTag="Career Arc"
            title="Storytelling Journey"
            subtitle="Key milestones in filmmaking, script development, and commercial directing."
          />

          <ol className="relative border-l border-slate/60 pl-8 ml-2 space-y-10 list-none">
            <li className="relative">
              <span className="absolute -left-[37px] top-1.5 h-3.5 w-3.5 rounded-full bg-gold shadow-gold-glow border-2 border-midnight" aria-hidden="true" />
              <time className="text-xs font-semibold text-gold tracking-wider uppercase" dateTime="2024">2024 — Present</time>
              <h3 className="font-heading text-lg font-bold text-white mt-1">Independent Commercial Directing</h3>
              <p className="text-sm text-muted-foreground mt-1.5 max-w-xl leading-relaxed">
                Directing ad films, Instagram reels, and product videos for startups, fashion labels, and creative agencies. Building a body of work defined by aesthetic clarity and narrative precision.
              </p>
            </li>

            <li className="relative">
              <span className="absolute -left-[37px] top-1.5 h-3.5 w-3.5 rounded-full bg-slate border border-gold/50 border-2" aria-hidden="true" />
              <time className="text-xs font-semibold text-muted-foreground tracking-wider uppercase" dateTime="2021">2021 — 2023</time>
              <h3 className="font-heading text-lg font-bold text-white mt-1">Narrative Script Development & Short Films</h3>
              <p className="text-sm text-muted-foreground mt-1.5 max-w-xl leading-relaxed">
                Developed and directed original short film scripts exploring human connection, memory, and identity — selected for regional and national independent film festivals.
              </p>
            </li>
          </ol>
        </section> */}

        {/* 4. CTA Banner */}
        <section aria-label="Contact call-to-action">
          <CTABanner
            heading="Let&apos;s build something extraordinary."
            description="Open to select commercial directing, brand film commissions, and creative writing collaborations."
            buttonLabel="Start a Conversation"
          />
        </section>
      </div>
    </>
  );
}
