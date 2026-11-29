import type { WorkSeries } from "@/types/work-series";

// Presentation-stage content. Set cmsEnabled = true to restore Supabase-backed CMS.
export const cmsEnabled = false;

export const siteContent = {
  tagline: "Content Creator • Writer • Freelancer",
  heroTitle: "Bringing brands to life through visual storytelling..",
  heroSubtitle:
    "Creating ad films, product videos, and social content that help brands engage audiences and make a lasting impact.",
  showreelUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  showreelThumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1920&q=85",
  // heroBackgroundImage:
  //   "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=2400&q=85",
  heroBackgroundImage:
    "/images/herobg_flip.png",
  // portraitImage:
  //   "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85",
  portraitImage: "/images/selfPotrait.jpeg",
  introEyebrow: "Portrait intro",
  // introTitle: "I build cinematic worlds that feel intimate, clear, and quietly unforgettable.",
  introDescription:
    "I craft stories that connect brands with people through emotion, clarity, and cinematic storytelling.",
  skills: [
    {
      title: "Directing",
      description: "Visual leadership that turns ideas into feeling.",
    },
    {
      title: "Editing",
      description: "A precise rhythm for pacing, tension, and memory.",
    },
    {
      title: "Writing",
      description: "Narrative structure with an intimate, human voice.",
    },
    {
      title: "Brand Storytelling",
      description: "Story-led campaigns that stay relevant beyond launch.",
    },
  ],
  reels: [
    [
      {
        id: "reel-1",
        title: "Adithya",
        description: "From city lights to the goodness of village life, Adithya's journey takes an unexpected turn. Will her world collide with Anandan's pure heart? A female perspective on love and finding home🌸",
        thumbnail:
          "/images/EP9.png",
        href: "https://www.instagram.com/reel/DYpE-FMzP09/?igsh=MWNxNW1zcjRzaTZkNQ==",
        label: "Latest reel",
      },
      {
        id: "reel-2",
        title: "Adithya",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/EP8.png",
        href: "https://www.instagram.com/reel/DYmgT3pTc0O/?igsh=djd0NWhtYWNxZHZw",
        label: "Latest reel",
      }, {
        id: "reel-3",
        title: "Adithya",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/EP7.png",
        href: "https://www.instagram.com/reel/DYj7a8fzTaY/?igsh=MTFpbDBzbHUwMnZ2dA==",
        label: "Latest reel",
      }, {
        id: "reel-4",
        title: "Adithya",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/EP6.png",
        href: "https://www.instagram.com/reel/DYhWoR3TcBp/?igsh=MXU1MG1sYmc4YXcwMQ==",
        label: "Latest reel",
      },
      {
        id: "reel-5",
        title: "Adithya",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/EP5.png",
        href: "https://www.instagram.com/reel/DYex5TZpScQ/?igsh=MTZ6c3N3bjE5M2w2Mg==",
        label: "Latest reel",
      },
      {
        id: "reel-6",
        title: "Adithya",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/EP4.png",
        href: "https://www.instagram.com/reel/DYcNGxMp8iI/?igsh=MTAyamJsN3I5ZXU1cQ==",
        label: "Latest reel",
      },
      {
        id: "reel-7",
        title: "Adithya",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/EP3.png",
        href: "https://www.instagram.com/reel/DYZoRTPJGmi/?igsh=MXF0dTFnb3RsdW4xOQ==",
        label: "Latest reel",
      },
      {
        id: "reel-8",
        title: "Adithya",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/EP2.png",
        href: "https://www.instagram.com/reel/DYXDhEcpIXG/?igsh=dnJ1dWJ1eHk5empu",
        label: "Latest reel",
      },
      {
        id: "reel-9",
        title: "Adithya",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/EP1.png",
        href: "https://www.instagram.com/reel/DYUesgQpret/?igsh=MWRlZzk5N3MyNW92cA==",
        label: "Latest reel",
      },
      // {
      //   id: "reel-2",
      //   title: "Afterlight",
      //   description: "Warm frames, cinematic pacing, and emotional clarity.",
      //   thumbnail:
      //     "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
      //   href: "https://www.instagram.com/",
      //   label: "New episode",
      // },
      // {
      //   id: "reel-3",
      //   title: "A Frame in Bloom",
      //   description: "Editorial storytelling shaped around gesture and light.",
      //   thumbnail:
      //     "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80",
      //   href: "https://www.instagram.com/",
      //   label: "Behind the scenes",
      // },
      // {
      //   id: "reel-4",
      //   title: "Slow Summer",
      //   description: "Gentle visual narrative for a modern, reflective audience.",
      //   thumbnail:
      //     "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
      //   href: "https://www.instagram.com/",
      //   label: "Weekly drop",
      // },
    ], [
      {
        id: "reel-12",
        title: "DS EP12",
        description: "The Delivery Story — Final part",
        thumbnail:
          "/images/delivery-final.jpeg",
        href: "https://www.instagram.com/reel/DG0Qe3_TM8u/?gwpx=MWR3bGs2MTJoazUwOQ==",
        label: "Final part",
      },
      {
        id: "reel-1",
        title: "DS EP11",
        description: "From city lights to the goodness of village life, Adithya's journey takes an unexpected turn. Will her world collide with Anandan's pure heart? A female perspective on love and finding home🌸",
        thumbnail:
          "/images/ds_EP11.jpeg",
        href: "https://www.instagram.com/reel/DG0Qe3_TM8u/?igsh=MWR3bGs2MTJoazUwOQ==",
        label: "Latest reel",
      },
      {
        id: "reel-2",
        title: "DS EP10",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/ds_EP10.jpeg",
        href: "https://www.instagram.com/reel/DGqA5BYTM3a/?igsh=dzI0Z2F4MjY3eWNw",
        label: "Latest reel",
      }, {
        id: "reel-3",
        title: "DS EP9",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/ds_EP9.jpeg",
        href: "https://www.instagram.com/reel/DGkwPluzdJx/?igsh=NHd1Yjc5dzN4OWNp",
        label: "Latest reel",
      }, {
        id: "reel-4",
        title: "DS EP8",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/ds_EP8.jpeg",
        href: "https://www.instagram.com/reel/DGSzNjYTzBU/?igsh=MXZva3lxeDR6MGd3MA==",
        label: "Latest reel",
      },
      {
        id: "reel-5",
        title: "DS EP7",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/ds_EP7.jpeg",
        href: "https://www.instagram.com/reel/DGF6pv8ziTX/?igsh=cXBobTNleGdvMGZv",
        label: "Latest reel",
      },
      {
        id: "reel-6",
        title: "DS EP6",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/ds_EP6.jpeg",
        href: "https://www.instagram.com/reel/DFuynv4TZYr/?igsh=ajhiZDE2Y2VwcXZq",
        label: "Latest reel",
      },
      {
        id: "reel-7",
        title: "DS EP5",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/ds_EP5.jpeg",
        href: "https://www.instagram.com/reel/DFP0_rbz5Db/?igsh=MXVxNWNnZjk0Mml0dw==",
        label: "Latest reel",
      },
      {
        id: "reel-8",
        title: "DS EP4",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/ds_EP4.jpeg",
        href: "https://www.instagram.com/reel/DFDFF4Tzfkm/?igsh=MTR6dG11cmh2YjBwdA==",
        label: "Latest reel",
      },
      {
        id: "reel-9",
        title: "DS EP3",
        description: "A short-form study in atmosphere and stillness.",
        thumbnail:
          "/images/ds_EP3.jpeg",
        href: "https://www.instagram.com/reel/DEmqzQPTeGU/?igsh=ZnN4dGUwNHhnODd2",
        label: "Latest reel",
      },
      {
        id: "reel-10",
        title: "DS EP2",
        description: "Warm frames, cinematic pacing, and emotional clarity.",
        thumbnail:
          "/images/ds_EP2.jpeg",
        href: "https://www.instagram.com/reel/DEHvse2TBXA/?igsh=MWNhNmdwOXU3Z3AweA==",
        label: "New episode",
      },
      {
        id: "reel-11",
        title: "DS EP1",
        description: "Editorial storytelling shaped around gesture and light.",
        thumbnail:
          "/images/ds_EP1.jpeg",
        href: "https://www.instagram.com/reel/DDwb78VToor/?igsh=MWw1ZHQ4b2NjYmRxNg==",
        label: "Behind the scenes",
      },
    ],],
  philosophy: {
    headline:
      "The most memorable films do not simply show something. They leave room for you to feel it.",
    body: "Every decision—from a held glance to the quiet after a line—is made in service of the story. Craft is not decoration; it is the way an idea becomes human.",
  },
} as const;

/**
 * Instagram series shown on the home page (slider) and the /work page (still grid).
 * Add episodes to `items` as they are published — new series stay "coming soon" until then.
 */
export const workSeries: readonly WorkSeries[] = [
  {
    id: "adithya",
    title: "Adithya",
    episodes: 9,
    // cover: "/images/ras.jpeg",
    // reels are stored newest-first; reverse so Episode 1 comes first
    items: [...siteContent.reels[0]].reverse(),
  },
  {
    id: "the-delivery-story",
    title: "The Delivery Story",
    episodes: 12,
    // reels are stored newest-first; reverse so Episode 1 comes first
    items: [...siteContent.reels[1]].reverse(),
  },
  {
    id: "second-chance",
    title: "Second Chance",
    cover: "/images/secondChance.jpg.jpeg",
    items: [
      {
        id: "second-chance-1",
        title: "Second Chance Episode 1",
        description: "Second Chance — Episode 1",
        thumbnail: "/images/secondChance.jpg.jpeg",
        href: "https://www.instagram.com/reel/DRzNrR_k6Ai/?igsh=Ymh3eW9iNTZjYnJk",
        label: "Episode 1",
      },
    ],
  },
  {
    id: "new-joinee",
    title: "New Joinee",
    episodes: 7,
    cover: "/images/nj-1.jpeg",
    items: [
      {
        id: "new-joinee-1",
        title: "New Joinee Part 1",
        description: "New Joinee — Part 1",
        thumbnail: "/images/nj-1.jpeg",
        href: "https://www.instagram.com/reel/DdvOsDSp_ZE/?stkn=MWw4NTViNWZnazdzdQ==",
        label: "Part 1",
      },
      {
        id: "new-joinee-2",
        title: "New Joinee Part 2",
        description: "New Joinee — Part 2",
        thumbnail: "/images/nj-2.jpeg",
        href: "https://www.instagram.com/reel/Dd030UKJcio/?stkn=NzYwZzlnamQybTM5",
        label: "Part 2",
      },
      {
        id: "new-joinee-3",
        title: "New Joinee Part 3",
        description: "New Joinee — Part 3",
        thumbnail: "/images/nj-3.jpeg",
        href: "https://www.instagram.com/reel/Dd8mzS2pC_p/?stkn=MXd1YWFyaWl1OTJrcg==",
        label: "Part 3",
      },
      {
        id: "new-joinee-4",
        title: "New Joinee Part 4",
        description: "New Joinee — Part 4",
        thumbnail: "/images/nj-4.jpeg",
        href: "https://www.instagram.com/reel/DeEblgNJ6KF/?cnvx=MTQ2NnVmaXozZG8zNQ==",
        label: "Part 4",
      },
      {
        id: "new-joinee-5",
        title: "New Joinee Part 5",
        description: "New Joinee — Part 5",
        thumbnail: "/images/nj-5.jpeg",
        href: "https://www.instagram.com/reel/DeTIpqspR6Z/?evlk=MWVtOHhpNndtOWxldg==",
        label: "Part 5",
      },
      {
        id: "new-joinee-6",
        title: "New Joinee Part 6",
        description: "New Joinee — Part 6",
        thumbnail: "/images/nj-6.jpeg",
        href: "https://www.instagram.com/reel/DebdaOTpoW-/?lqvp=MXBieHZ1bXV4YjB4aA==",
        label: "Part 6",
      },
      {
        id: "new-joinee-7",
        title: "New Joinee Final Part",
        description: "New Joinee — Final part",
        thumbnail: "/images/nj-final.jpeg",
        href: "https://www.instagram.com/reel/DenytuOu13I/?cnvx=MTd2bzFyc2FraDl4Mg==",
        label: "Final part",
      },
    ],
  },
  {
    id: "they-met-again",
    title: "They Met Again",
    episodes: 2,
    cover: "/images/tma-1.jpeg",
    items: [
      {
        id: "they-met-again-1",
        title: "They Met Again Episode 1",
        description: "They Met Again — Episode 1",
        thumbnail: "/images/tma-1.jpeg",
        href: "https://www.instagram.com/reel/DN-nxmcEoQQ/?igsh=NjIyYmlueXA2NTdr",
        label: "Episode 1",
      },
      {
        id: "they-met-again-2",
        title: "They Met Again Episode 2",
        description: "They Met Again — Episode 2",
        thumbnail: "/images/tma-2.jpeg",
        href: "https://www.instagram.com/reel/DOYXTXFEWZO/?igsh=MXRwNndiamI2Nml5cw==",
        label: "Final part",
      },
    ],
  },
  {
    id: "abcd",
    title: "ABCD",
    episodes: 4,
    cover: "/images/abcd-p1.jpeg",
    items: [
      {
        id: "abcd-1",
        title: "ABCD Part 1",
        description: "ABCD — Part 1",
        thumbnail: "/images/abcd-p1.jpeg",
        href: "https://www.instagram.com/reel/DMkodiPvDgX/?evlk=YjI5dDB6bnYxNXI0",
        label: "Part 1",
      },
      {
        id: "abcd-2",
        title: "ABCD Part 2",
        description: "ABCD — Part 2",
        thumbnail: "/images/abcd-p2.jpeg",
        href: "https://www.instagram.com/reel/DMxX2JBvG84/?gwpx=NnZsYWg3MzJlNWU=",
        label: "Part 2",
      },
      {
        id: "abcd-3",
        title: "ABCD Part 3",
        description: "ABCD — Part 3",
        thumbnail: "/images/abcd-p3.jpeg",
        href: "https://www.instagram.com/reel/DN5ePudjy36/?jplx=NmJrdjI1cGJtZXRm",
        label: "Part 3",
      },
      {
        id: "abcd-4",
        title: "ABCD Part 4",
        description: "ABCD — Part 4",
        thumbnail: "/images/abcd-final.jpeg",
        href: "https://www.instagram.com/reel/DN-nlmVDwFQ/?fqnt=YWFzZ2I5d3l0amQw",
        label: "Final part",
      },
    ],
  },
];

/** Supabase-compatible project rows (snake_case) */
export const staticProjects = [
  {
    id: "nocturne",
    slug: "nocturne",
    title: "Nocturne",
    client: "Independent Film",
    year: 2025,
    category_slug: "ad-films",
    description: "A study in stillness, memory and light—filmed across three nights in Mumbai.",
    challenge: "Create emotional depth without dialogue, relying purely on visual rhythm and ambient sound.",
    idea: "Use the city after midnight as a character—empty streets, neon reflections, solitary figures.",
    execution: "Shot on location over three nights with natural light and a single lens. Minimal crew, maximum intention.",
    outcome: "Selected for regional film festivals. Generated organic reach of 120K+ across platforms.",
    thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=85",
    video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    featured: true,
    published: true,
    created_at: "2025-01-01",
    updated_at: "2025-01-01",
    project_media: [
      {
        id: "nm1",
        media_url: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80",
        caption: "Night exterior setup",
        display_order: 1,
        media_type: "image",
      },
      {
        id: "nm2",
        media_url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
        caption: "Camera test — golden hour",
        display_order: 2,
        media_type: "image",
      },
    ],
  },
  {
    id: "in-between",
    slug: "in-between",
    title: "In Between",
    client: "Brand Story",
    year: 2025,
    category_slug: "product-videos",
    description: "A tactile portrait of the rituals that make a day feel complete.",
    challenge: "Launch a lifestyle brand without resorting to lifestyle clichés.",
    idea: "Focus on the in-between moments—the pause before the first sip, the fold of a collar.",
    execution: "Macro cinematography paired with a single continuous score. One-day shoot, natural window light.",
    outcome: "40% increase in product page engagement. Featured in brand's global campaign.",
    thumbnail: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1600&q=85",
    video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    featured: true,
    published: true,
    created_at: "2025-02-01",
    updated_at: "2025-02-01",
    project_media: [],
  },
  {
    id: "after-rain",
    slug: "after-rain",
    title: "After Rain",
    client: "Editorial",
    year: 2024,
    category_slug: "instagram-reels",
    description: "A small film about returning to yourself after the storm passes.",
    challenge: "Tell a complete emotional arc in under 60 seconds for vertical format.",
    idea: "Rain as metaphor—washing away, then the first ray of light through clouds.",
    execution: "Handheld iPhone footage mixed with cinematic B-roll. Edited to a single piano motif.",
    outcome: "280K views on Instagram. Reposted by three major editorial accounts.",
    thumbnail: "/WhatsApp Image 2026-08-05 at 10.58.32 PM.jpeg",
    external_url: "https://www.instagram.com/storyverse_._?igsh=NGxvaDVhY255Yjkz",
    featured: true,
    published: true,
    created_at: "2024-06-01",
    updated_at: "2024-06-01",
    project_media: [],
  },
  {
    id: "the-ordinary",
    slug: "the-ordinary",
    title: "The Ordinary",
    client: "Lifestyle Campaign",
    year: 2024,
    category_slug: "ad-films",
    description: "Everyday objects, observed with new attention and quiet wonder.",
    challenge: "Make the mundane feel extraordinary without artifice.",
    idea: "Treat a kitchen table like a stage. Ordinary objects as protagonists.",
    execution: "Tabletop cinematography with shallow depth of field. Warm tungsten palette throughout.",
    outcome: "Campaign reached 2M impressions. Won Best Branded Content at a regional awards show.",
    thumbnail: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1600&q=85",
    video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    featured: true,
    published: true,
    created_at: "2024-03-01",
    updated_at: "2024-03-01",
    project_media: [],
  },
  {
    id: "golden-hour",
    slug: "golden-hour",
    title: "Golden Hour",
    client: "Fashion Label",
    year: 2024,
    category_slug: "ad-films",
    description: "Light, fabric and movement in the last thirty minutes of day.",
    challenge: "Capture an entire collection in a single golden hour window.",
    idea: "The collection doesn't move—the light does. Choreograph the sun, not the models.",
    execution: "Rapid location changes across rooftops. Shot entirely during magic hour.",
    outcome: "Campaign film for global launch. 500K+ organic views.",
    thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1600&q=85",
    video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    featured: false,
    published: true,
    created_at: "2024-09-01",
    updated_at: "2024-09-01",
    project_media: [],
  },
  {
    id: "pulse",
    slug: "pulse",
    title: "Pulse",
    client: "Tech Startup",
    year: 2023,
    category_slug: "product-videos",
    description: "A product film that feels like a heartbeat—rhythmic, alive, human.",
    challenge: "Differentiate a SaaS product in a saturated market without feature-dumping.",
    idea: "Show the product through the rhythm of a creative professional's day.",
    execution: "Split-screen editing synced to an original score. Mixed live-action and screen capture.",
    outcome: "Used as primary launch asset. Contributed to 3x signup rate during launch week.",
    thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=85",
    video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    featured: false,
    published: true,
    created_at: "2023-11-01",
    updated_at: "2023-11-01",
    project_media: [],
  },
] as const;

export const staticWriting = [
  {
    id: "w1",
    slug: "on-looking-long-enough",
    title: "On looking long enough",
    category_slug: "blogs",
    summary: "A note on patience, observation and the frame before the frame.",
    thumbnail: "https://images.unsplash.com/photo-1455390582260-0446de124279?auto=format&fit=crop&w=800&q=80",
    external_url: "https://medium.com",
    featured: true,
    published: true,
    created_at: "2025-03-01",
    updated_at: "2025-03-01",
  },
  {
    id: "w2",
    slug: "the-language-of-quiet",
    title: "The language of quiet",
    category_slug: "creative-writing",
    summary: "Why restraint can carry more feeling than spectacle.",
    thumbnail: "https://images.unsplash.com/photo-1457369804613-52bf61b792b7?auto=format&fit=crop&w=800&q=80",
    external_url: "https://medium.com",
    featured: true,
    published: true,
    created_at: "2025-01-15",
    updated_at: "2025-01-15",
  },
  {
    id: "w3",
    slug: "notes-from-the-edit",
    title: "Notes from the edit",
    category_slug: "scripts",
    summary: "Small decisions that change the rhythm of a story.",
    thumbnail: "https://images.unsplash.com/photo-1516979187450-637abb072f93?auto=format&fit=crop&w=800&q=80",
    external_url: "https://medium.com",
    featured: false,
    published: true,
    created_at: "2024-11-01",
    updated_at: "2024-11-01",
  },
  {
    id: "w4",
    slug: "between-scenes",
    title: "Between scenes",
    category_slug: "screenplays",
    summary: "What happens in the silence between two lines of dialogue.",
    thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80",
    external_url: "https://medium.com",
    featured: false,
    published: true,
    created_at: "2024-08-01",
    updated_at: "2024-08-01",
  },
] as const;

export const staticAwards = [
  {
    id: "a1",
    title: "Best Branded Content",
    organization: "Regional Film Awards",
    year: 2024,
    project_title: "The Ordinary",
    description: "Recognised for cinematic storytelling in commercial film.",
  },
  {
    id: "a2",
    title: "Emerging Content Creator",
    organization: "Independent Film Festival",
    year: 2024,
    project_title: "Nocturne",
    description: "Selected from 200+ submissions for visual narrative excellence.",
  },
  {
    id: "a3",
    title: "Best Short Film",
    organization: "National Student Film Competition",
    year: 2023,
    project_title: "After Rain",
    description: "Awarded for emotional storytelling in under 60 seconds.",
  },
] as const;

export const staticTestimonials = [
  {
    id: "t1",
    quote:
      "Reshma has a rare ability to find the emotional truth in a brief and translate it into something that stays with you. Her work elevated our entire brand narrative.",
    author: "Priya Sharma",
    title: "Creative Director",
    company: "Studio North",
    avatar_url: null,
  },
  {
    id: "t2",
    quote:
      "Working with Reshma felt like collaborating with someone who truly understands the language of film—not just the technical side, but the feeling behind every frame.",
    author: "Arjun Mehta",
    title: "Founder",
    company: "Pulse Tech",
    avatar_url: null,
  },
] as const;

// Convenience exports for homepage (camelCase for component props)
export const featuredProjects = staticProjects.filter((p) => p.featured);
export const featuredWriting = staticWriting.filter((w) => w.featured);
