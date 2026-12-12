/**
 * Centralized Portfolio Data — KCK CHOWDARY
 * Edit this file to add your profile photo, resume PDF, or live project demo URLs.
 */

window.PORTFOLIO_DATA = {
  brand: {
    brandName: 'KCK CHOWDARY',
    displayName: 'Chenna Kesava Chowdary',
    fullName: 'Kommi Chenna Kesava Chowdary',
    title: 'CSE AI & DS Student | Developer | Creative Video Editor',
    college: 'Dhanalakshmi Srinivasan University',
    department: 'Computer Science and Engineering – Artificial Intelligence & Data Science',
    github: 'https://github.com/kommichennakesavachowdary-prog',
    linkedin: 'https://www.linkedin.com/in/kommichennakesavachowdary',
    email: 'kommichennakesavachowdary@gmail.com',
    contactProvider: 'formspree',
    formspreeEndpoint: 'https://formspree.io/f/mgayagjb',
    web3formsAccessKey: '06739f08-b51c-47bd-8bbf-a786e024dde1',
    profilePhotoPath: 'assets/images/profile.jpg',
    resumePdfPath: 'assets/resume/KCK_Chowdary_Resume.pdf',
    resumePreviewPath: 'assets/resume/KCK_Chowdary_Resume_Preview.jpg',
  },

  roles: [
    'CSE AI & DS Student',
    'Web Developer',
    'Creative Video Editor',
    'Digital Creator',
  ],

  technicalSkills: [
    {
      category: 'Programming',
      items: [
        { code: 'PY', name: 'Python', note: 'Core scripting & problem solving' },
        { code: 'C', name: 'C', note: 'Structured programming & fundamentals' },
        { code: 'JS', name: 'JavaScript', note: 'Interactive logic & application behavior' },
      ],
    },
    {
      category: 'Web Development',
      items: [
        { code: 'H5', name: 'HTML5', note: 'Semantic, accessible document structure' },
        { code: 'C3', name: 'CSS3', note: 'Responsive layouts, Flexbox, Grid & animations' },
        { code: 'JS', name: 'JavaScript', note: 'DOM architecture, state & validation' },
      ],
    },
    {
      category: 'Developer Tools',
      items: [
        { code: 'GT', name: 'Git', note: 'Version control & branching workflows' },
        { code: 'GH', name: 'GitHub', note: 'Repository hosting & collaboration' },
        { code: 'VS', name: 'VS Code', note: 'Primary development environment' },
      ],
    },
  ],

  creativeSkills: [
    {
      title: 'Video Editing',
      previewType: 'timeline',
      previewLabel: 'Multi-Track Timeline',
      description:
        'Pacing, seamless transitions, audio balancing, and narrative flow for engaging visual stories.',
    },
    {
      title: 'YouTube Video Editing',
      previewType: 'youtube',
      previewLabel: '16:9 Long-Form',
      description:
        'Retention-focused long-form cuts, B-roll integration, motion callouts, and clean sound design.',
    },
    {
      title: 'Instagram Reels Editing',
      previewType: 'reels',
      previewLabel: '9:16 Vertical Cut',
      description:
        'High-energy vertical edits synced to audio beats with crisp dynamic captions and hooks.',
    },
    {
      title: 'Thumbnail Design',
      previewType: 'thumbnail',
      previewLabel: 'CTR Composition',
      description:
        'High-contrast focal framing, expressive typography, and color separation built to capture clicks.',
    },
    {
      title: 'Poster Design',
      previewType: 'poster',
      previewLabel: 'Visual Layout',
      description:
        'Balanced typographic hierarchy, glowing accents, and cohesive branding for digital posters.',
    },
    {
      title: 'AI Video Creation',
      previewType: 'aivideo',
      previewLabel: 'AI-Assisted Media',
      description:
        'Combining generative AI visuals, voice synthesis, and post-production editing into modern shorts.',
    },
  ],

  // Strictly ONLY TWO Featured Projects: CrickAuction & Nova AI
  projects: [
    {
      id: 'crickauction',
      number: '01',
      title: 'CrickAuction – IPL Auction Simulator',
      status: 'Concept Showcase',
      description:
        'An IPL Auction Simulator concept designed to recreate the excitement of cricket franchise auctions through player selection, team management, bidding systems, and budget management.',
      categories: ['Web Development', 'JavaScript', 'Cricket Gaming'],
      modulesLabel: 'Concept Architecture (Planned System Modules)',
      modules: [
        'IPL franchise selection',
        'Player auction system',
        'Real-time bidding',
        'Team budget management',
        'Squad building',
      ],
      thumbnail: 'assets/images/crickauction-thumb.jpg',
      thumbnailAlt: 'CrickAuction IPL Auction Simulator futuristic cricket stadium concept thumbnail',
      githubUrl: 'https://github.com/kommichennakesavachowdary-prog',
      // Add a real deployed URL when live; button stays hidden while empty
      demoUrl: '',
    },
    {
      id: 'nova-ai',
      number: '02',
      title: 'Nova AI – Personal AI Assistant',
      status: 'Concept Showcase',
      description:
        'A personal AI assistant concept designed to combine intelligent conversations, voice assistance, coding support, study assistance, image generation, and document analysis into one platform.',
      categories: ['Artificial Intelligence', 'Web Development', 'AI Assistant'],
      modulesLabel: 'Concept Architecture (Planned Capabilities)',
      modules: [
        'AI chat interface',
        'Voice assistant',
        'Coding and study assistance',
        'Image generation',
        'PDF and document analysis',
      ],
      thumbnail: 'assets/images/nova-ai-thumb.jpg',
      thumbnailAlt: 'Nova AI Personal AI Assistant futuristic holographic neural orb thumbnail',
      githubUrl: 'https://github.com/kommichennakesavachowdary-prog',
      // Add a real deployed URL when live; button stays hidden while empty
      demoUrl: '',
    },
  ],
};
