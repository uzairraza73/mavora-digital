'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, FileCheck, SlidersHorizontal, Users, MessageSquareText, CircleDollarSign, Target, Database, PieChart, LayoutTemplate, BarChart, Code, PenTool, Sparkles, MonitorPlay, Camera, Share2, Megaphone, Eye, Network } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, MouseEvent } from 'react';
import Contact from '@/components/Contact';
import Hero from '@/components/Hero';
import BrandTicker from '@/components/BrandTicker';
import Projects from '@/components/Projects';
import Team from '@/components/Team';
import styles from './page.module.css';

const aboutCards = [
  {
    id: 1,
    title: "Our Mission",
    icon: Target,
    desc: "To empower brands through innovative digital strategies that drive measurable growth and create lasting impact.",
  },
  {
    id: 2,
    title: "Our Vision",
    icon: Eye,
    desc: "To be the leading creative force shaping the future of digital marketing, setting new standards for excellence.",
  },
  {
    id: 3,
    title: "Collaborate with Us",
    icon: Network,
    desc: "Let's build something extraordinary — from stunning visuals to interactive modern creative innovative experiences.",
  }
];

const services = [
  {
    title: 'Video Editing',
    desc: 'Professional video editing to make your visual content engaging and impactful.',
    icon: MonitorPlay,
    colorClass: 'serviceBlue',
    gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
  },
  {
    title: 'Brand Shoot',
    desc: "High-quality photography and shoots to elevate your brand's visual identity.",
    icon: Camera,
    colorClass: 'servicePink',
    gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
  },
  {
    title: 'Graphic Designing',
    desc: "Creative graphics and designs that communicate your brand's message effectively.",
    icon: PenTool,
    colorClass: 'serviceOrange',
    gradient: 'linear-gradient(135deg, #f97316, #ef4444)',
  },
  {
    title: 'AI Content Creation',
    desc: 'Leveraging AI tools to produce high-quality, relevant content at scale.',
    icon: Sparkles,
    colorClass: 'serviceGreen',
    gradient: 'linear-gradient(135deg, #10b981, #3b82f6)',
  },
  {
    title: 'Meta Ads',
    desc: 'Targeted advertising campaigns on Facebook and Instagram to drive conversions.',
    icon: Megaphone,
    colorClass: 'serviceIndigo',
    gradient: 'linear-gradient(135deg, #6366f1, #a855f7)',
  },
  {
    title: 'Social Media Management',
    desc: 'Strategic handling of your social profiles to build community and engagement.',
    icon: Share2,
    colorClass: 'serviceYellow',
    gradient: 'linear-gradient(135deg, #eab308, #f97316)',
  },
  {
    title: 'Web Development',
    desc: 'Custom, responsive websites designed for performance and seamless user experience.',
    icon: Code,
    colorClass: 'serviceBlue',
    gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
  },
];

const whyChooseUsLeft = [
  {
    id: "01",
    title: <>Results-<br />Driven<br />Approach</>,
    description: "We focus on strategies that don't just look good",
    icon: FileCheck,
    numberClass: "wcuNumber",
    cardShapeClass: "wcuCardSquare",
    wrapperAlignClass: "wcuAlignEnd"
  },
  {
    id: "02",
    title: <>Customized<br />Solutions</>,
    description: "Every brand is different. We tailor every campaign.",
    icon: SlidersHorizontal,
    numberClass: "wcuNumber wcuNumberLeft2",
    cardShapeClass: "wcuCardRect",
    wrapperAlignClass: "wcuAlignStart"
  },
  {
    id: "03",
    title: <>Full-Services<br />Team</>,
    description: "From content creation to paid ads and SEO",
    icon: Users,
    numberClass: "wcuNumber wcuNumberLeft3",
    cardShapeClass: "wcuCardSquare",
    wrapperAlignClass: "wcuAlignEnd"
  }
];

const whyChooseUsRight = [
  {
    id: "04",
    title: <>Transparent<br />Communication</>,
    description: "You're always in the loop with regular update.",
    icon: MessageSquareText,
    highlight: false,
    numberClass: "wcuNumber wcuNumberHighlight",
    cardShapeClass: "wcuCardRect",
    wrapperAlignClass: "wcuAlignStart"
  },
  {
    id: "05",
    title: <>Affordable &<br />Scalable</>,
    description: "Whether you're a startup or scaling enterprise",
    icon: CircleDollarSign,
    numberClass: "wcuNumber wcuNumberRight",
    cardShapeClass: "wcuCardSquare",
    wrapperAlignClass: "wcuAlignEnd"
  },
  {
    id: "06",
    title: <>Client-Centric<br />Mindset</>,
    description: "Your success is our mission. We treat your brand like it’s our own.",
    icon: Target,
    numberClass: "wcuNumber wcuNumberRight",
    cardShapeClass: "wcuCardRect",
    wrapperAlignClass: "wcuAlignStart"
  }
];

type Service = (typeof services)[number];

function AnimatedServiceCard({ service }: { service: Service }) {
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-1, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-8, 8]), { stiffness: 200, damping: 20 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct * 2);
    mouseY.set(yPct * 2);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
  };

  const serviceSlug = service.title.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '');

  return (
    <Link href={`/services/${serviceSlug}`} style={{ display: 'block', textDecoration: 'none' }}>
      <motion.div
        ref={ref}
        variants={cardVariants}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 800 }}
        className={styles.serviceCard}
      >
        {/* Animated gradient glow border (appears on hover via CSS) */}
        <span className={`${styles.serviceCardBorder} ${styles[service.colorClass + 'Border']}`} />

        {/* Icon */}
        <div className={`${styles.serviceIconWrapper} ${styles[service.colorClass]}`}>
          <service.icon size={20} className={styles.serviceIcon} />
          <span className={`${styles.serviceIconGlow} ${styles[service.colorClass + 'Glow']}`} />
        </div>

        <h3 className={styles.serviceTitle}>{service.title}</h3>
        <p className={styles.serviceDesc}>{service.desc}</p>

        {/* Bottom accent line */}
        <span className={`${styles.serviceAccentLine} ${styles[service.colorClass + 'Line']}`} />
      </motion.div>
    </Link>
  );
}



export default function Home() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <Hero />
      
      {/* Brand Ticker */}
      <BrandTicker />

      {/* About Us Section */}
      <section id="about" className="section container">
        <div className={styles.aboutContainer}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={styles.aboutLeftCol}
          >
            <h2 className={styles.aboutMainTitle}>
              <span style={{ position: 'relative' }}>
                Elevating
                <span className={styles.aboutMainTitleUnderDot}></span>
              </span> brands <br />
              through digital design.
            </h2>
            
            <p className={styles.aboutMainDesc}>
              At <strong>Mavora Digital</strong> Agency, we don't just build websites — we create digital experiences that inspire, engage, and convert.
            </p>
            
            <p className={styles.aboutMainDesc}>
              We believe great design starts with great ideas. That's why we work closely with our clients to understand their vision, goals, and audience.
            </p>

            <div className={styles.aboutNewProfileRow}>
              <div className={styles.aboutNewAvatarWrapper}>
                <Image src="/4.png" alt="Arnold Vain" fill className={styles.aboutNewAvatar} />
              </div>
              <div className={styles.aboutNewProfileInfo}>
                <h4 className={styles.aboutNewName}>Arnold Vain</h4>
                <p className={styles.aboutNewRole}>Founder & CEO</p>
                <div className={styles.aboutNewSocials}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </div>
              </div>
              
              <Link href="#contact" className={styles.aboutNewContactBtn}>
                <ArrowRight size={18} /> Get in touch
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={styles.aboutRightCol}
          >

            <div className={styles.stackedCardsWrapper}>
              {aboutCards.map((card, idx) => (
                <div key={card.id} className={styles.stackedCard}>
                  <div className={styles.stackedCardIconWrapper}>
                    <card.icon size={42} className={styles.stackedCardIcon} />
                  </div>
                  {idx === aboutCards.length - 1 ? (
                    <>
                      <h3 className={styles.stackedCardTitle}>{card.title}</h3>
                      <p className={styles.stackedCardDesc}>{card.desc}</p>
                    </>
                  ) : (
                    <>
                      <h3 className={styles.stackedCardTitle}>{card.title}</h3>
                      <p className={styles.stackedCardDesc}>{card.desc}</p>
                    </>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`section container ${styles.servicesContainer}`}>
        {/* Ambient background orbs */}
        <div className={styles.servicesOrb1} />
        <div className={styles.servicesOrb2} />

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="sectionHeaderLine"
        >
          <div className="sectionHeaderBadge">
            <span className="sectionHeaderBadgeGlow" />
            SERVICES
          </div>
        </motion.div>

        <motion.div
          className={styles.servicesGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } }
          }}
        >
          {services.map((service) => (
            <AnimatedServiceCard key={service.title} service={service} />
          ))}
        </motion.div>
      </section>

      {/* Portfolio / Projects Section */}
      <Projects />

      {/* Team Section */}
      <Team />

      {/* Why Choose Us Section */}
      <section className="section container">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="sectionHeaderLine"
        >
          <div className="sectionHeaderBadge">
            <span className="sectionHeaderBadgeGlow" />
            WHY CHOOSE US
          </div>
        </motion.div>

        <div className={styles.wcuContainer}>
          {/* Left Column */}
          <div className={styles.wcuCol}>
            {whyChooseUsLeft.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${styles.wcuCardWrapper} ${styles.wcuCardWrapperLeft} ${styles[item.wrapperAlignClass]}`}
              >
                <div className={item.numberClass.split(' ').map(c => styles[c] || c).join(' ')}>{item.id}</div>
                <div className={`${styles.wcuCard} ${styles[item.cardShapeClass]}`}>
                  <div className={styles.wcuHeader}>
                    <div className={styles.wcuIconWrapper}>
                      <item.icon size={20} className={styles.wcuIcon} />
                    </div>
                    <h3 className={styles.wcuTitle}>{item.title}</h3>
                  </div>
                  <p className={styles.wcuDesc}>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Middle Column (Tech Stack Marquee) */}
          <div className={styles.techStackMarqueeContainer}>
            {/* Plane 1: Bottom to Top */}
            <div className={styles.marqueeVertical}>
              <div className={styles.marqueeTrackUp}>
                {[1, 2].map((set) => (
                  <div key={`set-1-${set}`} className={styles.marqueeSet}>
                    {[1, 2, 3].map((num) => (
                      <div key={num} className={styles.imageFrame}>
                        <Image src={`/${num}.png`} alt={`Work ${num}`} fill className={styles.frameImage} />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Plane 2: Top to Bottom */}
            <div className={styles.marqueeVertical}>
              <div className={styles.marqueeTrackDown}>
                {[1, 2].map((set) => (
                  <div key={`set-2-${set}`} className={styles.marqueeSet}>
                    {[4, 5, 6].map((num) => (
                      <div key={num} className={styles.imageFrame}>
                        <Image src={`/${num}.png`} alt={`Work ${num}`} fill className={styles.frameImage} />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className={styles.wcuCol}>
            {whyChooseUsRight.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${styles.wcuCardWrapper} ${styles.wcuCardWrapperRight} ${styles[item.wrapperAlignClass]}`}
              >
                <div className={item.numberClass.split(' ').map(c => styles[c] || c).join(' ')}>{item.id}</div>
                <div className={`${styles.wcuCard} ${item.highlight ? styles.wcuCardHighlight : ''} ${styles[item.cardShapeClass]}`}>
                  <div className={styles.wcuHeader}>
                    <div className={styles.wcuIconWrapper}>
                      <item.icon size={24} className={styles.wcuIcon} />
                      {item.id === "04" && <span className={styles.wcuGreenDot}></span>}
                    </div>
                    <h3 className={styles.wcuTitle}>{item.title}</h3>
                  </div>
                  <p className={styles.wcuDesc}>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}

