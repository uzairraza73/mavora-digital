export type ServiceData = {
  title: string;
  slug: string;
  tagline: string;
  description: string;
  gradient: string;
  accentColor: string;
  features: { icon: string; label: string; detail: string }[];
  steps: { number: string; title: string; desc: string }[];
};

export const servicesData: Record<string, ServiceData> = {
  'video-editing': {
    title: 'Video Editing',
    slug: 'video-editing',
    tagline: 'Tell your story through stunning visuals',
    description:
      'We craft cinematic, high-impact video content tailored for every platform — from short-form Reels and TikToks to long-form brand films. Our editors blend pacing, color grading, and sound design to make your content impossible to scroll past.',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
    accentColor: '#3b82f6',
    features: [
      { icon: '🎬', label: 'Reels & Short-Form', detail: 'Optimized for Instagram, TikTok & YouTube Shorts' },
      { icon: '🎨', label: 'Color Grading', detail: 'Cinematic tones that match your brand palette' },
      { icon: '🎵', label: 'Sound Design', detail: 'Music sync, SFX and voiceovers' },
      { icon: '✂️', label: 'Fast Turnaround', detail: 'Delivered within 48–72 hours' },
    ],
    steps: [
      { number: '01', title: 'Send Raw Footage', desc: 'Upload your clips or shoot footage and share it with us.' },
      { number: '02', title: 'Brief & Style', desc: 'We align on your brand tone, platform, and desired outcome.' },
      { number: '03', title: 'Edit & Review', desc: 'Receive a polished cut with revision rounds included.' },
      { number: '04', title: 'Final Delivery', desc: 'Export-ready files optimized for every platform.' },
    ],
  },
  'brand-shoot': {
    title: 'Brand Shoot',
    slug: 'brand-shoot',
    tagline: 'Your brand, seen in its best light',
    description:
      'A powerful brand shoot captures the soul of your business. We plan, style, and execute professional photo and video sessions that give you a library of premium content to use across all channels for months.',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    accentColor: '#ec4899',
    features: [
      { icon: '📸', label: 'Product Photography', detail: 'Clean, editorial shots for e-commerce and ads' },
      { icon: '👤', label: 'Personal Branding', detail: 'Portraits and lifestyle photos for founders & teams' },
      { icon: '🎥', label: 'BTS Content', detail: 'Behind-the-scenes footage for authentic storytelling' },
      { icon: '🗂️', label: 'Content Library', detail: 'Dozens of assets ready for months of posting' },
    ],
    steps: [
      { number: '01', title: 'Creative Concept', desc: 'We develop a mood board and shot list tailored to your brand.' },
      { number: '02', title: 'Shoot Day', desc: 'Professional shoot with full direction from our creative team.' },
      { number: '03', title: 'Editing & Retouching', desc: 'High-end retouching and color consistency across all assets.' },
      { number: '04', title: 'Asset Delivery', desc: 'Organized, labeled folders delivered via cloud link.' },
    ],
  },
  'graphic-designing': {
    title: 'Graphic Designing',
    slug: 'graphic-designing',
    tagline: 'Design that speaks before you say a word',
    description:
      'From social media templates to full brand identity systems, we create visuals that are bold, memorable, and strategically crafted. Every pixel is intentional — designed to convert, captivate, and communicate.',
    gradient: 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)',
    accentColor: '#f97316',
    features: [
      { icon: '🧩', label: 'Brand Identity', detail: 'Logos, color systems, typography and brand guides' },
      { icon: '📱', label: 'Social Templates', detail: 'Ready-to-post Canva/Figma templates for daily use' },
      { icon: '📄', label: 'Print & Digital', detail: 'Flyers, banners, decks and marketing collateral' },
      { icon: '⚡', label: 'Ad Creatives', detail: 'High-converting visuals for paid campaigns' },
    ],
    steps: [
      { number: '01', title: 'Brand Discovery', desc: 'We learn your brand values, audience and competitive landscape.' },
      { number: '02', title: 'Concept Designs', desc: 'Multiple design directions for you to explore and choose from.' },
      { number: '03', title: 'Revisions', desc: 'Refine the chosen concept until it is perfectly on-brand.' },
      { number: '04', title: 'Final Files', desc: 'All formats delivered — PNG, SVG, PDF and editable source files.' },
    ],
  },
  'ai-content-creation': {
    title: 'AI Content Creation',
    slug: 'ai-content-creation',
    tagline: 'Scale your content without scaling your team',
    description:
      'We combine the power of cutting-edge AI tools with expert human oversight to produce high-quality written, visual, and video content at a scale that was previously impossible. Stay consistent, stay relevant.',
    gradient: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
    accentColor: '#10b981',
    features: [
      { icon: '✍️', label: 'AI Copywriting', detail: 'Captions, blogs, scripts and ad copy at scale' },
      { icon: '🖼️', label: 'AI Visuals', detail: 'AI-generated images refined with human creativity' },
      { icon: '🤖', label: 'Automation', detail: 'Scheduled content pipelines that run themselves' },
      { icon: '📊', label: 'Performance Data', detail: 'Content decisions driven by real analytics' },
    ],
    steps: [
      { number: '01', title: 'Strategy Session', desc: 'Define your content pillars, tone of voice and posting frequency.' },
      { number: '02', title: 'AI Generation', desc: 'We produce a full month of content using tailored AI workflows.' },
      { number: '03', title: 'Human Review', desc: 'Every piece is reviewed, edited and quality-checked by our team.' },
      { number: '04', title: 'Publish & Iterate', desc: 'We post, track, and improve based on what performs.' },
    ],
  },
  'meta-ads': {
    title: 'Meta Ads',
    slug: 'meta-ads',
    tagline: 'Put your brand in front of the right people',
    description:
      'We design, launch, and optimize high-converting Meta ad campaigns across Facebook and Instagram. From audience research to creative testing and ROAS reporting — we handle the full funnel so you can focus on fulfillment.',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
    accentColor: '#6366f1',
    features: [
      { icon: '🎯', label: 'Audience Targeting', detail: 'Laser-focused targeting using custom and lookalike audiences' },
      { icon: '🧪', label: 'A/B Testing', detail: 'Systematic creative and copy testing to find winners fast' },
      { icon: '📈', label: 'ROAS Optimization', detail: 'Continuous bid and budget optimization for maximum return' },
      { icon: '📋', label: 'Monthly Reports', detail: 'Clear performance reports with actionable insights' },
    ],
    steps: [
      { number: '01', title: 'Audit & Research', desc: 'We audit your current setup and research your audience deeply.' },
      { number: '02', title: 'Campaign Build', desc: 'Full campaign architecture — creatives, copy, targeting and pixel setup.' },
      { number: '03', title: 'Launch & Monitor', desc: 'Go live with daily performance monitoring in the first two weeks.' },
      { number: '04', title: 'Scale & Report', desc: 'Scale winning ad sets and deliver clear monthly reports.' },
    ],
  },
  'social-media-management': {
    title: 'Social Media Management',
    slug: 'social-media-management',
    tagline: 'Build a community, not just a following',
    description:
      'We take the wheel on your social presence — from strategy and content creation to posting, community management, and growth. Your profiles become a magnet for your ideal audience, consistently showing up with impact.',
    gradient: 'linear-gradient(135deg, #eab308 0%, #f97316 100%)',
    accentColor: '#eab308',
    features: [
      { icon: '📅', label: 'Content Calendar', detail: 'A full month of planned, approved content in advance' },
      { icon: '💬', label: 'Community Mgmt', detail: 'Daily engagement with comments, DMs and followers' },
      { icon: '📊', label: 'Growth Analytics', detail: 'Monthly analytics reports with competitor benchmarking' },
      { icon: '🌐', label: 'Multi-Platform', detail: 'Coverage across Instagram, Facebook, LinkedIn and TikTok' },
    ],
    steps: [
      { number: '01', title: 'Profile Audit', desc: 'We audit your existing profiles and identify growth opportunities.' },
      { number: '02', title: 'Strategy & Calendar', desc: 'Build a data-backed content strategy and 30-day calendar.' },
      { number: '03', title: 'Create & Post', desc: 'Design, caption, and post content consistently on your behalf.' },
      { number: '04', title: 'Engage & Grow', desc: 'Active community management and monthly performance reviews.' },
    ],
  },
  'web-development': {
    title: 'Web Development',
    slug: 'web-development',
    tagline: 'A website that works as hard as you do',
    description:
      'We build fast, modern, and fully responsive websites that convert visitors into customers. From sleek landing pages to full multi-page business websites, every build is SEO-ready and crafted for performance.',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
    accentColor: '#3b82f6',
    features: [
      { icon: '⚡', label: 'Blazing Fast', detail: 'Optimized Core Web Vitals and sub-2s load times' },
      { icon: '📱', label: 'Fully Responsive', detail: 'Perfect on every device — mobile, tablet and desktop' },
      { icon: '🔍', label: 'SEO Ready', detail: 'Built with technical SEO best practices from day one' },
      { icon: '🔗', label: 'CMS Integration', detail: 'Easy content management so you own your site' },
    ],
    steps: [
      { number: '01', title: 'Discovery', desc: 'Goals, sitemap, competitor research and tech stack selection.' },
      { number: '02', title: 'Design', desc: 'High-fidelity Figma mockups reviewed and approved before build.' },
      { number: '03', title: 'Development', desc: 'Clean, performant code with staging environment for preview.' },
      { number: '04', title: 'Launch & Support', desc: 'Go live with post-launch support and handover training.' },
    ],
  },
};
