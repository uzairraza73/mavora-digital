export const projectCategories = [
  { id: 'all', label: 'All' },
  { id: 'ads', label: 'Ads' },
  { id: 'video-editing', label: 'Video Editing' },
  { id: 'graphic-designing', label: 'Graphic Designing' },
  { id: 'shooting', label: 'Shooting' },
  { id: 'website-development', label: 'Website Development' },
];

export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  categoryLabel: string;
  // For single image projects
  image: string;
  // For multi-image (slideshow) projects
  images?: string[];
  isVideo?: boolean;
  videoUrl?: string;
  description: string;
  tags: string[];
  behanceLink?: string;
  websiteLink?: string;
}

export const projectsData: ProjectItem[] = [
  // ─── Video Editing ────────────────────────────────────────────────
  {
    id: 2,
    title: 'Video Editing Project No 1',
    category: 'video-editing',
    categoryLabel: 'Video Editing',
    image: '/video editing 1 thumbnail.jpg',
    isVideo: true,
    videoUrl: '/video editing project no 1.mp4',
    description: 'Dynamic pacing, custom sound design, and color grading for a viral product launch video.',
    tags: ['Color Grading', 'Sound Design', 'Reels'],
  },

  // ─── Website Development ──────────────────────────────────────────
  {
    id: 10,
    title: 'Portfolio Website',
    category: 'website-development',
    categoryLabel: 'Website Development',
    image: '/proj-uzair-mockup.jpg',
    images: ['/proj-uzair-mockup.jpg', '/proj-uzair-2.png'],
    description: 'A clean and modern personal portfolio website built to showcase skills, projects, and experience in a professional way.',
    tags: ['PORTFOLIO', 'WEB', 'UI DESIGN'],
    websiteLink: 'https://www.uzair.ch/',
  },
  {
    id: 11,
    title: 'Online Food Ordering Website',
    category: 'website-development',
    categoryLabel: 'Website Development',
    image: '/proj-food-1.png',
    images: ['/proj-food-1.png', '/proj-food-2.png'],
    description: 'A fresh and easy-to-use food ordering website with a clean menu, smooth cart experience, and quick checkout — perfect for restaurants and food delivery services.',
    tags: ['WEB DESIGNING', 'WEB', 'FOOD'],
    behanceLink: 'https://www.behance.net/gallery/207324865/Food-web-landing-page-concept',
  },
  {
    id: 12,
    title: 'Ebike Sale Website',
    category: 'website-development',
    categoryLabel: 'Website Development',
    image: '/proj-ebike-mockup.png',
    images: ['/proj-ebike-mockup.png', '/proj-ebike.png'],
    description: 'A bold and high-energy landing page for an electric bike brand, designed to highlight performance features and drive direct online sales.',
    tags: ['EBIKE', 'LANDING PAGE', 'WEB'],
    behanceLink: 'https://www.behance.net/gallery/207098235/E-bike-landing-page-concept',
  },
  {
    id: 13,
    title: 'Hydra Virtual Reality',
    category: 'website-development',
    categoryLabel: 'Website Development',
    image: '/proj-hydra-mockup.png',
    images: ['/proj-hydra-mockup.png', '/proj-hydra.png'],
    description: 'A futuristic VR product landing page built for an immersive brand experience, featuring dark visuals and tech-forward design that matches the world of virtual reality.',
    tags: ['VR', 'LANDING PAGE', 'WEB'],
    behanceLink: 'https://www.behance.net/gallery/207635649/VR-full-landing-page-concept',
  },
];
