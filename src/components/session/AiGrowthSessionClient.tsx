'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Loader2,
  ArrowRight,
  CalendarPlus,
  Printer,
  AlertCircle,
  MessageCircle,
  MapPin,
  Coffee,
  ShieldCheck,
  RotateCcw,
  Users,
  Clock,
  Zap,
  Award,
  Play,
  ChevronLeft,
  ChevronRight,
  Star,
} from 'lucide-react';
import { trackConversionEvent } from '@/lib/tracking';
import { trackMetaCapiEvent } from '@/lib/meta-capi';
import {
  loadRazorpayScript,
  openRazorpayCheckout,
  type RazorpaySuccessResponse,
} from '@/lib/razorpayCheckout';


type GoogleReview = {
  name: string;
  date: string;
  text: string;
};

const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: 'Devam Dave',
    date: '2 Dec 2025',
    text: "Mr Jaydeep is well experience in Degital marketing . Shreeji Multispecialty hospital tie up with Epsilon for last couple of years. He help us in patient's foot fall. Highly recommend for social media & Website development 👍🏻",
  },
  {
    name: 'Dr Dharmesh',
    date: '2 Dec 2025',
    text: 'Expert and easy to work with. Thoroughly enjoyed working with Mr Jaydeep and team.',
  },
  {
    name: 'Dr VORA',
    date: '2 Dec 2025',
    text: 'Excellent work. Working with this guys for 2 years.',
  },
  {
    name: 'healthcare physiotherapy clinic',
    date: '1 Feb 2025',
    text: "I went forward with online marketing for my clinic. I received a very great experience with the services provided by epislon's team. They provided very accurate approach and also gave good ideas and Guida for how to go forward and achieving best deals. Thank you so much jaydeepbhai and team.",
  },
  {
    name: 'dr.hiral',
    date: '29 Jan 2025',
    text: "Epsilon Technology is a one-stop solution for all digital marketing needs. From managing our social media to providing bulk WhatsApp and email tools, they've helped our business scale like never before. Their attention to detail and results-oriented approach set them apart from other companies. Plus, the team is friendly, professional, and always willing to go the extra mile. Highly recommend them for businesses of any size!",
  },
  {
    name: 'Janvi',
    date: '28 Jan 2025',
    text: "Exceptional Website Development Service Epsilon Technology has truly exceeded our expectations with their website development services. They created a sleek, modern, and fully responsive website tailored perfectly to our business needs. The design is visually stunning, and the user experience is seamless across all devices. Their team was attentive, communicative, and proactive throughout the entire process, ensuring every detail was addressed. The website not only looks amazing but also loads quickly and is optimized for search engines. If you're looking for professional website development that drives results, Epsilon Technology is the partner you need! Highly recommended!",
  },
  {
    name: 'JAYESH MALAM',
    date: '2 Dec 2025',
    text: 'Great experience! The team is creative, responsive, and truly cares about helping businesses grow online.',
  },
  {
    name: 'Ronak Vasani',
    date: '2 Dec 2025',
    text: 'Very nice work. First they understand your requirement and provide you the tailor made solutions. Its really very useful with Excellence knowledge by the owner Mr.Jaydeep Katariya and service delevered timing is the best.',
  },
  {
    name: 'rathod jaydeep',
    date: '2 Dec 2025',
    text: "I've worked with many agencies, but this digital marketing company genuinely stands out. They understood my needs, delivered fast, communicated clearly, and most importantly—gave real, measurable results. My leads, engagement, and visibility have all improved noticeably. Highly recommended!",
  },
  {
    name: 'Mayur Panchal',
    date: '2 Dec 2025',
    text: 'My experience with Epsilon Digital Marketing has been outstanding. Their team has a deep understanding of SEO, social media marketing, and digital strategy. They took the time to understand our business goals and delivered a customized marketing plan that produced real results. Communication has always been smooth, and the team is very professional, friendly, and prompt in their support. I would highly recommend Epsilon Digital Marketing to anyone looking for reliable and result-driven digital marketing services.',
  },
];


const EARLY_BIRD_PRICE = 499;
const REGULAR_PRICE = 999;

const AGENDA_ITEMS = [
  {
    num: '01',
    tag: 'Meta Ads',
    title: 'Meta Ads દ્વારા નવા ગ્રાહકો કેવી રીતે મેળવવા?',
    detail: 'Local businesses માટે right audience, offer framing અને ad budget waste અટકાવવાની practical framework.',
  },
  {
    num: '02',
    tag: 'GMB • SEO • AEO',
    title: 'Google My Business, SEO અને AEO દ્વારા organic ગ્રાહકો કેવી રીતે મેળવવા?',
    detail: 'Google Maps ranking, local SEO અને ChatGPT / AI search (AEO) માં તમારો business top પર આવે તેવી practical strategy.',
  },
  {
    num: '03',
    tag: 'Practical AI',
    title: 'AIનો તમારા ધંધામાં પ્રેક્ટિકલ ઉપયોગ કેવી રીતે કરવો?',
    detail: 'Content, sales replies, competitor research અને daily decision-making માં ChatGPT / Gemini નો real workflow.',
  },
  {
    num: '04',
    tag: 'WhatsApp AI',
    title: 'WhatsApp AI Chatbot દ્વારા 24 કલાક ગ્રાહકોને જવાબ કેવી રીતે આપવા?',
    detail: 'રાત્રે 11 વાગ્યે આવતી enquiry પણ instant respond, qualify અને CRM માં automatically save થાય તેવું setup.',
  },
  {
    num: '05',
    tag: 'Automation',
    title: 'Automation દ્વારા સમય બચાવી ધંધો કેવી રીતે વધારવો?',
    detail: 'Manual follow-ups, spreadsheet chaos અને missed leads દૂર કરીને repeatable sales pipeline બનાવો.',
  },
  {
    num: '06',
    tag: 'Live Demo',
    title: 'Live Demo અને તમારા સવાલોના જવાબ.',
    detail: 'Real working systems નું live demonstration + તમારા business માટે direct Q&A session.',
  },
];

const IMPACT_STRIP = [
  { icon: Clock, value: '2 Hours', label: 'Hands-On Live Session' },
  { icon: Users, value: '30 Seats', label: 'Business Owners Only' },
  { icon: Zap, value: 'Live Demo', label: 'AI, Ads & WhatsApp Systems' },
  { icon: Coffee, value: 'Included', label: 'Breakfast at Sarovar Portico' },
];

type TrustLogo = {
  name: string;
  src: string;
  darkBg?: boolean;
};

const TRUST_LOGOS: TrustLogo[] = [
  {
    name: 'CVM Jewellery Manufacturing Company',
    src: '/ai session Logo/Untitled Design.png',
    darkBg: true,
  },
  {
    name: 'Divine Interior',
    src: '/ai session Logo/WhatsApp Image 2026-12-29 at 4.08.50 PM.jpeg',
  },
  {
    name: 'Gujarat Police',
    src: '/ai session Logo/WhatsApp Image 2026-12-29 at 4.08.50 PM (1).jpeg',
  },
  {
    name: 'KTA Travel',
    src: '/ai session Logo/WhatsApp Image 2026-12-29 at 4.08.51 PM.jpeg',
  },
  {
    name: 'Piyu Gruh Udhyog',
    src: '/ai session Logo/WhatsApp Image 2026-12-29 at 4.08.51 PM (1).jpeg',
  },
  {
    name: "Dr. Krupali's Rainbow Pediatric Rehabilitation Clinic",
    src: '/ai session Logo/WhatsApp Image 2026-12-29 at 4.08.52 PM.jpeg',
  },
  {
    name: 'Royal The Optical Mall',
    src: '/ai session Logo/WhatsApp Image 2026-12-29 at 4.08.52 PM (1).jpeg',
  },
  {
    name: 'Shreeji Multi Speciality Hospital',
    src: '/ai session Logo/WhatsApp Image 2026-12-29 at 4.08.52 PM (2).jpeg',
  },
  {
    name: 'Shree Swaminarayan Suvarna Mukhya Mandir',
    src: '/ai session Logo/WhatsApp Image 2026-12-29 at 4.08.53 PM.jpeg',
  },
  {
    name: 'Trimurti Hospitals',
    src: '/ai session Logo/WhatsApp Image 2026-12-29 at 4.08.53 PM (1).jpeg',
  },
  {
    name: 'Pulse Hospital & Diabetes Center',
    src: '/ai session Logo/Untitled Design (1).png',
  },
  {
    name: 'Windson Solar Energy',
    src: '/ai session Logo/WhatsApp Image 2026-12-29 at 4.08.54 PM.jpeg',
  },
];

type ReviewVideo = {
  id: string;
  platform: 'youtube' | 'instagram';
  label: string;
  embedUrl: string;
  sourceUrl: string;
  thumbnailUrl?: string;
};

const REVIEW_VIDEOS: ReviewVideo[] = [
  {
    id: 'WgWL0rA_y9A',
    platform: 'youtube',
    label: 'Client Review 01',
    embedUrl:
      'https://www.youtube.com/embed/WgWL0rA_y9A?rel=0&playsinline=1&autoplay=1&enablejsapi=1',
    sourceUrl: 'https://youtube.com/shorts/WgWL0rA_y9A',
    thumbnailUrl: 'https://i.ytimg.com/vi/WgWL0rA_y9A/hqdefault.jpg',
  },
  {
    id: 'vvrbX3GmOsM',
    platform: 'youtube',
    label: 'Client Review 02',
    embedUrl:
      'https://www.youtube.com/embed/vvrbX3GmOsM?rel=0&playsinline=1&autoplay=1&enablejsapi=1',
    sourceUrl: 'https://youtube.com/shorts/vvrbX3GmOsM',
    thumbnailUrl: 'https://i.ytimg.com/vi/vvrbX3GmOsM/hqdefault.jpg',
  },
  {
    id: '7WOBASECbNU',
    platform: 'youtube',
    label: 'Client Review 03',
    embedUrl:
      'https://www.youtube.com/embed/7WOBASECbNU?rel=0&playsinline=1&autoplay=1&enablejsapi=1',
    sourceUrl: 'https://youtube.com/shorts/7WOBASECbNU',
    thumbnailUrl: 'https://i.ytimg.com/vi/7WOBASECbNU/hqdefault.jpg',
  },
  {
    id: 'DhQH49VoqbC',
    platform: 'instagram',
    label: 'Client Review 04',
    embedUrl: 'https://www.instagram.com/reel/DhQH49VoqbC/embed',
    sourceUrl: 'https://www.instagram.com/reel/DhQH49VoqbC/',
  },
  {
    id: 'DZ65VRWxQbZ',
    platform: 'instagram',
    label: 'Client Review 05',
    embedUrl: 'https://www.instagram.com/reel/DZ65VRWxQbZ/embed',
    sourceUrl: 'https://www.instagram.com/reel/DZ65VRWxQbZ/',
  },
  {
    id: 'DZxITQLzYDj',
    platform: 'instagram',
    label: 'Client Review 06',
    embedUrl: 'https://www.instagram.com/reel/DZxITQLzYDj/embed',
    sourceUrl: 'https://www.instagram.com/reel/DZxITQLzYDj/',
  },
  {
    id: 'DaQbftaoOVC',
    platform: 'instagram',
    label: 'Client Review 07',
    embedUrl: 'https://www.instagram.com/reel/DaQbftaoOVC/embed',
    sourceUrl: 'https://www.instagram.com/reel/DaQbftaoOVC/',
  },
];

const BARCODE_WIDTHS = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2, 2, 1, 1, 3, 2, 1, 2];

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
  encodeURIComponent("Epsilon Technology's AI & Automation Live Interactive Session") +
  '&dates=20270123T020000Z/20270123T040000Z' +
  '&details=' +
  encodeURIComponent(
    'Executive Morning Session by Epsilon Technology: Meta Ads, Practical AI, WhatsApp AI Chatbot, Automation & Live Demo.'
  ) +
  '&location=' +
  encodeURIComponent('Sarovar Portico Hotel, Junagadh, Gujarat');

interface RegistrationResult {
  registrationId: string;
  fullName: string;
  contactNumber: string;
  businessName: string;
  amountInr: number;
  orderId: string;
  paymentId: string;
  templateSent: boolean;
}

type PaymentStage = 'idle' | 'creating_order' | 'awaiting_payment' | 'verifying';

function getCookie(name: string): string {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? decodeURIComponent(match[2]) : '';
}

function TicketBarcode() {
  return (
    <div className="flex items-stretch h-8 gap-[2.5px] select-none" aria-hidden="true">
      {BARCODE_WIDTHS.map((w, idx) => (
        <span key={idx} className="bg-[#0B1F3A]" style={{ width: `${w}px` }} />
      ))}
    </div>
  );
}

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

function InstagramReelEmbed({ sourceUrl, label }: { sourceUrl: string; label: string }) {
  useEffect(() => {
    const processEmbeds = () => {
      window.instgrm?.Embeds.process();
    };

    const existingScript = document.getElementById(
      'instagram-embed-script'
    ) as HTMLScriptElement | null;
    if (existingScript) {
      if (window.instgrm) {
        processEmbeds();
      } else {
        existingScript.addEventListener('load', processEmbeds, { once: true });
      }
      return;
    }

    const script = document.createElement('script');
    script.id = 'instagram-embed-script';
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    script.onload = processEmbeds;
    document.body.appendChild(script);
  }, []);

  const permalink = `${sourceUrl}${sourceUrl.includes('?') ? '&' : '?'
    }utm_source=ig_embed&utm_campaign=loading`;

  return (
    <div className="w-full min-h-[460px] bg-white flex items-center justify-center">
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={permalink}
        data-instgrm-version="14"
        aria-label={label}
        style={{
          background: '#FFFFFF',
          border: 0,
          borderRadius: '16px',
          boxShadow: 'none',
          margin: '0 auto',
          maxWidth: '100%',
          minWidth: 0,
          padding: 0,
          width: '100%',
        }}
      >
        <div className="w-full h-[460px] flex items-center justify-center bg-slate-50">
          <Loader2 size={24} className="animate-spin text-[#EA580C]" />
        </div>
      </blockquote>
    </div>
  );
}

const GUJ_HEADING_STYLE = {
  fontFamily: 'var(--font-gujarati), var(--font-outfit), sans-serif',
};
const GUJ_BODY_STYLE = {
  fontFamily: 'var(--font-gujarati), var(--font-inter), sans-serif',
};

export function AiGrowthSessionClient({
  gujaratiFontClass,
  initialPriceInr = EARLY_BIRD_PRICE,
}: {
  gujaratiFontClass?: string;
  initialPriceInr?: number;
}) {
  const [fullName, setFullName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');

  const [paymentStage, setPaymentStage] = useState<PaymentStage>('idle');
  const submitting = paymentStage !== 'idle';
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<RegistrationResult | null>(null);
  const [activeYouTubeId, setActiveYouTubeId] = useState<string | null>(null);
  const [loadedYouTubeId, setLoadedYouTubeId] = useState<string | null>(null);
  const [igReloadKeys, setIgReloadKeys] = useState<Record<string, number>>({});
  const [activeSlide, setActiveSlide] = useState(0);
  const [maxSlide, setMaxSlide] = useState(REVIEW_VIDEOS.length - 1);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);
  const [showAllGoogleReviews, setShowAllGoogleReviews] = useState(false);
  const paymentSucceededRef = useRef(false);
  const reviewsScrollRef = useRef<HTMLDivElement>(null);
  const youtubeRevealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastActiveVideoRef = useRef<{ id: string; platform: 'youtube' | 'instagram' } | null>(null);
  const ytIframeRefs = useRef<Record<string, HTMLIFrameElement | null>>({});
  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    hasDragged: false,
  });

  const pauseYouTubeIframe = useCallback((videoId: string) => {
    const iframe = ytIframeRefs.current[videoId];
    if (!iframe?.contentWindow) return;
    try {
      iframe.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }),
        'https://www.youtube.com'
      );
    } catch {
      // Ignore cross-origin postMessage errors
    }
  }, []);

  const stopOtherVideos = useCallback(
    (nextId: string, nextPlatform: 'youtube' | 'instagram') => {
      const prev = lastActiveVideoRef.current;
      if (prev && prev.id !== nextId) {
        if (prev.platform === 'youtube') {
          pauseYouTubeIframe(prev.id);
        } else {
          // Instagram embeds do not provide a pause postMessage API, so remount only that iframe
          setIgReloadKeys((keys) => ({ ...keys, [prev.id]: (keys[prev.id] || 0) + 1 }));
        }
      }
      lastActiveVideoRef.current = { id: nextId, platform: nextPlatform };
    },
    [pauseYouTubeIframe]
  );

  const getCardStep = useCallback((el: HTMLDivElement) => {
    const firstCard = el.firstElementChild as HTMLElement | null;
    const styles = window.getComputedStyle(el);
    const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
    return firstCard ? firstCard.offsetWidth + gap : 340;
  }, []);

  const updateSliderMetrics = useCallback(() => {
    const el = reviewsScrollRef.current;
    if (!el) return;
    const cardStep = getCardStep(el);
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const totalStops = maxScroll <= 2 ? 0 : Math.max(0, Math.ceil((maxScroll - 2) / cardStep));
    setMaxSlide(totalStops);
    if (maxScroll <= 2) {
      setActiveSlide(0);
      return;
    }
    const index = Math.min(totalStops, Math.round(el.scrollLeft / cardStep));
    setActiveSlide(index);
  }, [getCardStep]);

  const scrollToSlide = (index: number) => {
    const el = reviewsScrollRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(index, maxSlide));
    const cardStep = getCardStep(el);
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft = clamped === maxSlide ? maxScroll : Math.min(clamped * cardStep, maxScroll);
    el.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  const scrollReviews = (direction: 'left' | 'right') => {
    scrollToSlide(direction === 'left' ? activeSlide - 1 : activeSlide + 1);
  };

  const handleYouTubePlay = (videoId: string) => {
    if (youtubeRevealTimerRef.current) {
      clearTimeout(youtubeRevealTimerRef.current);
      youtubeRevealTimerRef.current = null;
    }
    stopOtherVideos(videoId, 'youtube');
    setActiveYouTubeId(videoId);
    setLoadedYouTubeId(null);
  };

  const handleYouTubeIframeLoad = (videoId: string) => {
    if (youtubeRevealTimerRef.current) {
      clearTimeout(youtubeRevealTimerRef.current);
    }
    // Wait briefly for YouTube's internal player init frame before fading out the thumbnail
    youtubeRevealTimerRef.current = setTimeout(() => {
      setLoadedYouTubeId((prev) => (prev === videoId ? prev : videoId));
    }, 350);
  };

  const handleSliderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = reviewsScrollRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      hasDragged: false,
    };
  };

  const handleSliderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDown || e.pointerType !== 'mouse') return;
    const el = reviewsScrollRef.current;
    if (!el) return;
    const delta = e.clientX - dragStateRef.current.startX;
    if (Math.abs(delta) > 6 && !dragStateRef.current.hasDragged) {
      dragStateRef.current.hasDragged = true;
      setIsDraggingSlider(true);
    }
    if (dragStateRef.current.hasDragged) {
      el.scrollLeft = dragStateRef.current.startScrollLeft - delta;
    }
  };

  const handleSliderPointerUp = () => {
    if (!dragStateRef.current.isDown) return;
    dragStateRef.current.isDown = false;
    setIsDraggingSlider(false);
    // Reset click suppression on next tick after any click fires
    if (dragStateRef.current.hasDragged) {
      setTimeout(() => {
        dragStateRef.current.hasDragged = false;
      }, 0);
    }
  };

  const handleSliderClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragStateRef.current.hasDragged) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  useEffect(() => {
    updateSliderMetrics();
    window.addEventListener('resize', updateSliderMetrics);

    // Preconnect to YouTube domains so video playback starts faster on click
    const preconnectOrigins = [
      'https://www.youtube.com',
      'https://i.ytimg.com',
      'https://www.googlevideo.com',
    ];
    preconnectOrigins.forEach((href) => {
      if (!document.querySelector(`link[rel="preconnect"][href="${href}"]`)) {
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = href;
        document.head.appendChild(link);
      }
    });

    // Detect when user clicks into a YouTube or Instagram iframe so any other playing video stops
    const syncActiveIframe = () => {
      const activeEl = document.activeElement;
      if (!(activeEl instanceof HTMLIFrameElement)) return;
      const wrapper = activeEl.closest<HTMLElement>('[data-video-id]');
      const videoId = activeEl.dataset.videoId || wrapper?.dataset.videoId;
      const platform = (activeEl.dataset.videoPlatform || wrapper?.dataset.videoPlatform) as
        | 'youtube'
        | 'instagram'
        | undefined;
      if (!videoId || (platform !== 'youtube' && platform !== 'instagram')) return;
      if (lastActiveVideoRef.current?.id === videoId) return;
      stopOtherVideos(videoId, platform);
    };

    const focusPoll = setInterval(syncActiveIframe, 250);
    window.addEventListener('blur', syncActiveIframe);

    return () => {
      clearInterval(focusPoll);
      window.removeEventListener('blur', syncActiveIframe);
      window.removeEventListener('resize', updateSliderMetrics);
      if (youtubeRevealTimerRef.current) {
        clearTimeout(youtubeRevealTimerRef.current);
      }
    };
  }, [updateSliderMetrics, stopOtherVideos]);

  const [activePrice, setActivePrice] = useState<number>(
    initialPriceInr === REGULAR_PRICE ? REGULAR_PRICE : EARLY_BIRD_PRICE
  );
  const isEarlyBird = activePrice === EARLY_BIRD_PRICE;

  useEffect(() => {
    trackConversionEvent(
      'solution_page_view',
      { page_name: 'AI Growth Session Junagadh' },
      { oncePerSessionKey: 'ai_growth_session_view' }
    );
  }, []);

  const resetForm = () => {
    setFullName('');
    setContactNumber('');
    setBusinessName('');
    setErrorMsg('');
    setPaymentStage('idle');
    setResult(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = fullName.trim();
    const digitsOnly = contactNumber.replace(/\D/g, '');
    const trimmedBusiness = businessName.trim();

    if (!trimmedName) {
      setErrorMsg('કૃપા કરીને તમારું પૂરું નામ લખો.');
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorMsg('કૃપા કરીને સાચો 10 અંકનો WhatsApp નંબર લખો.');
      return;
    }
    if (!trimmedBusiness) {
      setErrorMsg('કૃપા કરીને તમારા બિઝનેસનું નામ લખો.');
      return;
    }

    setPaymentStage('creating_order');
    paymentSucceededRef.current = false;

    try {
      const params = new URLSearchParams(window.location.search);
      const eventId = `AGS-${Date.now().toString(36).toUpperCase()}`;
      const utmSource = params.get('utm_source') || '';
      const utmMedium = params.get('utm_medium') || '';
      const utmCampaign = params.get('utm_campaign') || '';
      const fbclid = params.get('fbclid') || '';
      const fbp = getCookie('_fbp');
      const fbc = getCookie('_fbc');

      // Load Razorpay Checkout.js and create server-side order in parallel
      const [scriptLoaded, orderRes] = await Promise.all([
        loadRazorpayScript(),
        fetch('/api/ai-growth-session/create-order/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: trimmedName,
            contactNumber: digitsOnly,
            businessName: trimmedBusiness,
            websiteTrap,
            eventId,
            utm_source: utmSource,
            utm_medium: utmMedium,
            utm_campaign: utmCampaign,
            fbclid,
            fbp,
            fbc,
          }),
        }),
      ]);

      const orderData = await orderRes.json().catch(() => ({}));
      if (!orderRes.ok || orderData.status !== 'success') {
        throw new Error(
          orderData.message || 'Could not initialize payment. Please try again.'
        );
      }

      if (!scriptLoaded || !window.Razorpay) {
        throw new Error(
          'Failed to load Razorpay Checkout. Please check your internet connection and try again.'
        );
      }

      const keyId = orderData.key_id as string | undefined;
      const order = orderData.order as
        | { id: string; amount: number; currency: string }
        | undefined;
      const serverAmountInr = Number(orderData.amountInr) || activePrice;
      const registrationId = String(orderData.registrationId || eventId);

      if (serverAmountInr !== activePrice) {
        setActivePrice(serverAmountInr);
        setPaymentStage('idle');
        setErrorMsg(
          `First 10 Early Bird seats are now filled. Ticket price is updated to ₹${serverAmountInr}. Please click "Pay ₹${serverAmountInr} & Reserve Seat" to continue.`
        );
        return;
      }

      if (!keyId || !order?.id) {
        throw new Error('Invalid Razorpay order response from server.');
      }

      trackConversionEvent('plan_selected', {
        plan_name: 'AI Growth Session Junagadh',
        value: serverAmountInr,
        currency: 'INR',
      });

      setPaymentStage('awaiting_payment');

      openRazorpayCheckout({
        keyId,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency || 'INR',
        name: 'Epsilon Technology',
        description: `AI Growth Session — 23 Jan 2027, Junagadh (₹${serverAmountInr})`,
        prefill: {
          name: orderData.prefill?.name || trimmedName,
          contact: orderData.prefill?.contact || digitsOnly,
        },
        themeColor: '#EA580C',
        onDismiss: () => {
          if (paymentSucceededRef.current) return;
          setPaymentStage('idle');
          setErrorMsg(
            'Payment cancelled. No amount was deducted — click again whenever you are ready.'
          );
        },
        onFailure: (paymentErr) => {
          if (paymentSucceededRef.current) return;
          setPaymentStage('idle');
          setErrorMsg(paymentErr.message || 'Payment failed. Please try again.');
        },
        onSuccess: async (paymentResponse: RazorpaySuccessResponse) => {
          paymentSucceededRef.current = true;
          setPaymentStage('verifying');
          setErrorMsg('');
          try {
            const verifyRes = await fetch('/api/ai-growth-session/verify-payment/', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature,
                fullName: trimmedName,
                contactNumber: digitsOnly,
                businessName: trimmedBusiness,
                eventId: registrationId,
                utm_source: utmSource,
                utm_medium: utmMedium,
                utm_campaign: utmCampaign,
                fbclid,
                fbp,
                fbc,
              }),
            });

            const verifyData = await verifyRes.json().catch(() => ({}));
            if (!verifyRes.ok || verifyData.status !== 'success') {
              throw new Error(
                verifyData.message ||
                'Could not verify payment. If amount was deducted, please WhatsApp us with your payment ID.'
              );
            }

            const finalRegId = String(verifyData.registrationId || registrationId);
            const finalAmountInr = Number(verifyData.amountInr) || serverAmountInr;
            const finalPaymentId = String(
              verifyData.paymentId || paymentResponse.razorpay_payment_id
            );

            setResult({
              registrationId: finalRegId,
              fullName: verifyData.fullName || trimmedName,
              contactNumber: verifyData.contactNumber || digitsOnly,
              businessName: verifyData.businessName || trimmedBusiness,
              amountInr: finalAmountInr,
              orderId: verifyData.orderId || paymentResponse.razorpay_order_id,
              paymentId: finalPaymentId,
              templateSent: Boolean(verifyData.templateSent),
            });

            trackMetaCapiEvent({
              eventName: 'Purchase',
              eventId: finalRegId,
              user: {
                phone: digitsOnly,
                firstName: trimmedName.split(/\s+/)[0] || '',
              },
              customData: {
                content_name: 'AI Growth Session Ticket',
                transaction_id: finalPaymentId,
                order_id: paymentResponse.razorpay_order_id,
                value: finalAmountInr,
                currency: 'INR',
              },
            });

            setPaymentStage('idle');
            document
              .getElementById('register-form')
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } catch (verifyErr) {
            setPaymentStage('idle');
            setErrorMsg(
              (verifyErr as Error).message ||
              'Payment verification failed. Please WhatsApp us with your payment screenshot.'
            );
          }
        },
      });
    } catch (err) {
      setPaymentStage('idle');
      setErrorMsg((err as Error).message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className={`${gujaratiFontClass || ''} min-h-screen bg-white text-[#0F172A]`}>
      {/* Single-Page A5 Landscape Print Styles */}
      <style>{`
        @media print {
          @page {
            size: A5 landscape;
            margin: 10mm;
          }
          header,
          footer,
          .no-print {
            display: none !important;
          }
          body {
            background: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          main {
            min-height: 0 !important;
          }
          .print-pass-only {
            position: fixed !important;
            inset: 0 !important;
            width: 100% !important;
            height: 100% !important;
            background: #ffffff !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            z-index: 9999 !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .print-pass-card {
            width: 100% !important;
            max-width: 185mm !important;
            box-shadow: none !important;
            break-inside: avoid !important;
          }
        }
      `}</style>

      {/* Dedicated Hidden Print Container */}
      {result && (
        <div className="hidden print-pass-only">
          <div className="print-pass-card rounded-3xl overflow-hidden border-2 border-[#0B1F3A] bg-white">
            <div className="bg-[#0B1F3A] text-white px-7 py-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-300">
                  Epsilon Technology · Official Entry Pass
                </p>
                <h2 className="text-xl font-bold mt-1" style={GUJ_HEADING_STYLE}>
                  ધંધો તમારો, માર્કેટિંગ અને Growth AIનું!
                </h2>
              </div>
              <div className="text-right shrink-0">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
                  Paid ₹{result.amountInr} · Confirmed
                </span>
                <p className="font-mono text-xs text-slate-300 mt-1.5">{result.registrationId}</p>
                <p className="font-mono text-[10px] text-slate-400 mt-0.5">{result.paymentId}</p>
              </div>
            </div>

            <div className="px-7 py-6 grid grid-cols-12 gap-6 items-center">
              <div className="col-span-7 space-y-3 border-r border-dashed border-slate-300 pr-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Attendee Name
                  </p>
                  <p className="text-xl font-extrabold text-[#0B1F3A]">{result.fullName}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Business
                    </p>
                    <p className="text-sm font-bold text-[#0B1F3A]">{result.businessName}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      WhatsApp
                    </p>
                    <p className="text-sm font-bold text-[#0B1F3A]">+91 {result.contactNumber}</p>
                  </div>
                </div>
              </div>

              <div className="col-span-5 space-y-2.5 text-xs">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Date
                  </p>
                  <p className="text-sm font-extrabold text-[#0B1F3A]">23 January 2027 (Sat)</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Time
                  </p>
                  <p className="text-sm font-extrabold text-[#0B1F3A]">7:30 AM – 9:30 AM</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Venue
                  </p>
                  <p className="text-sm font-extrabold text-[#0B1F3A]">
                    Sarovar Portico Hotel, Junagadh
                  </p>
                </div>
              </div>
            </div>

            <div className="px-7 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
              <p className="text-[11px] font-semibold text-slate-600">
                Please carry this pass (digital or printed) at the registration desk. · Breakfast
                Included
              </p>
              <TicketBarcode />
            </div>
          </div>
        </div>
      )}

      {/* ─── 1. CRISP HIGH-CONTRAST LIGHT HERO (WHITE + DEEP NAVY + ORANGE) ─── */}
      <section
        id="register-form"
        className="no-print relative overflow-hidden bg-white pt-24 pb-12 md:pt-28 md:pb-16 scroll-mt-16"
      >
        {/* Crisp ultra-subtle architectural grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(11,31,58,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,31,58,0.035) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Clean right-edge soft sky tint fade */}
        <div
          className="absolute top-0 right-0 w-[55%] h-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 80% 25%, rgba(234,88,12,0.07) 0%, rgba(255,255,255,0) 60%)',
          }}
        />

        <div className="container relative mx-auto px-4 sm:px-6 max-w-[1260px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* ── LEFT COLUMN: HIGH-CONTRAST HD SPEAKER PORTRAIT CARD ── */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden bg-[#0B1F3A] shadow-[0_24px_60px_rgba(11,31,58,0.22)] border border-slate-200">
                <div className="relative w-full aspect-[4/5]">
                  <Image
                    src="/images/jaydeep-speaker-hd.jpg"
                    alt="Jaydeep Kataria, Founder of Epsilon Technology"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover object-top"
                    priority
                  />
                  {/* Floating verified badge top-left */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B1F3A]/85 backdrop-blur-md border border-white/20 text-[10.5px] font-bold text-white shadow-lg">
                    <Award size={13} className="text-orange-400" />
                    <span>Meta Certified Partner</span>
                  </div>

                  {/* Crisp Dark Navy Name Band */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071426] via-[#071426]/85 to-transparent px-6 pt-16 pb-5 text-white">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-orange-400">
                      Host &amp; Speaker
                    </p>
                    <p className="text-2xl font-extrabold leading-tight mt-0.5">
                      Jaydeep Kataria
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Founder, Epsilon Technology · Junagadh
                    </p>
                  </div>
                </div>

                {/* High-Contrast Dark Footer Stats inside Portrait Card */}
                <div className="grid grid-cols-3 divide-x divide-white/10 bg-[#071426] py-3.5 text-center text-white border-t border-white/10">
                  <div>
                    <p className="text-sm font-extrabold text-orange-400">7+ Yrs</p>
                    <p className="text-[10px] text-slate-300 font-medium mt-0.5">Experience</p>
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-white">100+</p>
                    <p className="text-[10px] text-slate-300 font-medium mt-0.5">Systems Built</p>
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-white">50+</p>
                    <p className="text-[10px] text-slate-300 font-medium mt-0.5">Active Clients</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ── RIGHT COLUMN: BOLD HEADLINE + CRISP HIGH-CONTRAST REGISTRATION CARD ── */}
            <div className="lg:col-span-7">
              {/* Sharp Badges */}
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1F3A] text-white text-[11px] font-bold tracking-wide shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-orange-500" />
                  <span>Live Business Session · Junagadh</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-300 text-[#C2410C] text-[11px] font-extrabold tracking-wide shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#EA580C] animate-pulse" />
                  <span>Limited Seats Only · 30 Business Owners</span>
                </div>
              </div>

              {/* Single-Line Crisp Gujarati Headline */}
              <h1
                className="text-[1.7rem] sm:text-[2.1rem] lg:text-[1.95rem] xl:text-[2.3rem] font-bold leading-[1.35] text-[#0B1F3A] mb-3 md:whitespace-nowrap"
                style={GUJ_HEADING_STYLE}
              >
                ધંધો તમારો, માર્કેટિંગ અને{' '}
                <span className="text-[#EA580C]">Growth AIનું.</span>
              </h1>

              <p
                className="text-[15px] sm:text-base text-[#334155] leading-[1.75] max-w-xl mb-4"
                style={GUJ_BODY_STYLE}
              >
                તમારા બિઝનેસ માટે Meta Ads, Google My Business (SEO &amp; AEO), Practical AI,
                WhatsApp AI Chatbot અને Automation દ્વારા વધુ leads અને sales કેવી રીતે લાવવા —
                real-world live demo અને Q&amp;A સાથે 2 કલાકનું practical business session.
              </p>

              <div
                className="inline-flex items-start gap-2.5 px-4 py-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#0B1F3A] text-[13px] sm:text-[13.5px] leading-[1.6] max-w-xl mb-5"
                style={GUJ_BODY_STYLE}
              >
                <CheckCircle2 size={17} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-emerald-800">Free Additional Bonus:</strong> Session પૂર્ણ
                  થયા પછી <strong>Jaydeep Kataria</strong> સાથે{' '}
                  <strong>1-to-1 Business Discussion</strong> — તમારા business નું live diagnosis અને
                  custom solution બિલકુલ ફ્રી.
                </span>
              </div>

              {/* Luma-Style Date & Venue Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                <div className="flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-white border border-slate-200 shadow-[0_6px_20px_rgba(11,31,58,0.06)]">
                  <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 shrink-0 text-center bg-white">
                    <div className="bg-[#EA580C] text-white text-[9.5px] font-extrabold uppercase tracking-wider py-0.5 leading-tight">
                      Jan
                    </div>
                    <div className="text-lg font-extrabold text-[#0B1F3A] leading-7 tabular-nums">
                      23
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[15px] font-extrabold text-[#0B1F3A] leading-snug">
                      Saturday, 23 Jan 2027
                    </p>
                    <p className="text-[13px] font-medium text-slate-500 mt-0.5 tabular-nums">
                      7:30 AM – 9:30 AM IST
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-white border border-slate-200 shadow-[0_6px_20px_rgba(11,31,58,0.06)]">
                  <div className="w-12 h-12 rounded-xl bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center shrink-0">
                    <MapPin size={22} className="text-[#EA580C]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[15px] font-extrabold text-[#0B1F3A] leading-snug truncate">
                      Sarovar Portico Hotel
                    </p>
                    <p className="text-[13px] font-medium text-slate-500 mt-0.5 flex items-center gap-1.5">
                      <span>Junagadh</span>
                      <span className="text-slate-300">•</span>
                      <Coffee size={13} className="text-[#EA580C] shrink-0" />
                      <span className="truncate">Breakfast Included</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* HIGH-CONTRAST REGISTRATION CARD: Dark Navy Header + Pure White Form */}
              <div className="rounded-3xl bg-white border border-slate-200 shadow-[0_22px_55px_rgba(11,31,58,0.12)] overflow-hidden">
                {/* Dark Navy Pricing Header Band */}
                <div className="bg-[#0B1F3A] px-6 py-4 text-white flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-orange-400">
                      Limited 30 Business Owners
                    </p>
                    <h2
                      className="text-lg sm:text-xl font-bold text-white mt-0.5 leading-[1.3]"
                      style={GUJ_HEADING_STYLE}
                    >
                      {result ? 'તમારો Entry Pass રેડી છે!' : 'તમારી સીટ બુક કરો'}
                    </h2>
                  </div>

                  {/* Crisp High-Contrast Price Blocks — NO strikethrough on ₹999 */}
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`px-3.5 py-2 rounded-xl text-center border ${isEarlyBird
                          ? 'bg-[#EA580C] border-orange-400 shadow-lg shadow-orange-600/30'
                          : 'bg-white/10 border-white/15'
                        }`}
                    >
                      <p
                        className={`text-[9px] font-extrabold uppercase tracking-wider ${isEarlyBird ? 'text-orange-100' : 'text-slate-300'
                          }`}
                      >
                        First 10
                      </p>
                      <p className="text-lg font-extrabold text-white tabular-nums leading-tight">
                        ₹499
                      </p>
                    </div>
                    <div
                      className={`px-3.5 py-2 rounded-xl text-center border ${!isEarlyBird
                          ? 'bg-[#EA580C] border-orange-400 shadow-lg shadow-orange-600/30'
                          : 'bg-white/10 border-white/20'
                        }`}
                    >
                      <p
                        className={`text-[9px] font-extrabold uppercase tracking-wider ${!isEarlyBird ? 'text-orange-100' : 'text-slate-300'
                          }`}
                      >
                        After 10
                      </p>
                      <p className="text-lg font-extrabold text-white tabular-nums leading-tight">
                        ₹999
                      </p>
                    </div>
                  </div>
                </div>

                {/* Limited Seats Urgency Strip */}
                {!result && (
                  <div className="bg-orange-50 border-b border-orange-200 px-6 py-2.5 flex items-center justify-between gap-2 text-[12px] font-bold text-[#9A3412]">
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={14} className="text-[#EA580C] shrink-0" />
                      <span>
                        Limited Seats Only — Strictly 30 Business Owners (First 10 at ₹499)
                      </span>
                    </span>
                  </div>
                )}

                {/* Pure Crisp White Form Body */}
                <div className="p-6">
                  {result ? (
                    <div>
                      <div className="flex items-center gap-3 text-emerald-700 mb-4">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                          <CheckCircle2 size={22} />
                        </div>
                        <div>
                          <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em]">
                            Payment Verified · Seat Confirmed
                          </p>
                          <h3
                            className="text-xl font-bold text-[#0B1F3A]"
                            style={GUJ_HEADING_STYLE}
                          >
                            તમારી સીટ બુક થઈ ગઈ છે!
                          </h3>
                        </div>
                      </div>

                      <div className="rounded-2xl border-2 border-[#0B1F3A] bg-slate-50 p-5 mb-5">
                        <div className="flex flex-wrap items-start justify-between gap-2 pb-3 mb-3 border-b border-dashed border-slate-300">
                          <div>
                            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#EA580C]">
                              Entry Pass
                            </p>
                            <p className="text-lg font-extrabold text-[#0B1F3A] mt-0.5">
                              {result.fullName}
                            </p>
                            <p className="text-xs font-medium text-slate-600">
                              {result.businessName}
                            </p>
                          </div>
                          <span className="font-mono text-xs font-bold rounded-lg bg-[#0B1F3A] text-white px-2.5 py-1">
                            {result.registrationId}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs mb-4">
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                              Date &amp; Time
                            </p>
                            <p className="font-bold text-[#0B1F3A] mt-0.5">
                              23 Jan 2027 · 7:30–9:30 AM
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                              Venue
                            </p>
                            <p className="font-bold text-[#0B1F3A] mt-0.5">
                              Sarovar Portico, Junagadh
                            </p>
                          </div>
                          <div className="col-span-2 sm:col-span-1">
                            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                              Payment
                            </p>
                            <p className="font-bold text-emerald-700 mt-0.5">
                              ₹{result.amountInr} Paid
                            </p>
                            <p className="font-mono text-[10px] text-slate-500 truncate">
                              {result.paymentId}
                            </p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                            <MessageCircle size={14} />
                            {result.templateSent
                              ? `WhatsApp confirmation sent to ${result.contactNumber}`
                              : `Saved! Team will message ${result.contactNumber} shortly.`}
                          </span>
                          <TicketBarcode />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                        >
                          <Printer size={15} />
                          Print / Save Pass
                        </button>
                        <a
                          href={GOOGLE_CALENDAR_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-[#0B1F3A] hover:bg-slate-50 text-xs sm:text-sm font-bold transition-colors"
                        >
                          <CalendarPlus size={15} />
                          Add to Calendar
                        </a>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <RotateCcw size={14} />
                          New
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                      <input
                        type="text"
                        name="websiteTrap"
                        value={websiteTrap}
                        onChange={(e) => setWebsiteTrap(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                        className="hidden"
                        aria-hidden="true"
                      />

                      <div>
                        <label
                          htmlFor="ags-fullName"
                          className="block text-sm font-bold text-[#0B1F3A] mb-1.5"
                        >
                          Full Name <span className="text-[#EA580C]">*</span>
                        </label>
                        <input
                          id="ags-fullName"
                          type="text"
                          required
                          disabled={submitting}
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="તમારું પૂરું નામ"
                          className="w-full h-12 px-4 rounded-xl border border-slate-300 bg-slate-50/60 text-[#0F172A] placeholder:text-slate-400 text-[15px] focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-[#EA580C] focus:bg-white transition-all"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="ags-contactNumber"
                            className="block text-sm font-bold text-[#0B1F3A] mb-1.5"
                          >
                            WhatsApp Number <span className="text-[#EA580C]">*</span>
                          </label>
                          <div className="flex h-12 rounded-xl border border-slate-300 bg-slate-50/60 overflow-hidden focus-within:ring-2 focus-within:ring-orange-500/25 focus-within:border-[#EA580C] focus-within:bg-white transition-all">
                            <span className="inline-flex items-center px-3.5 bg-slate-100 border-r border-slate-300 text-sm font-bold text-[#0B1F3A]">
                              +91
                            </span>
                            <input
                              id="ags-contactNumber"
                              type="tel"
                              inputMode="numeric"
                              required
                              disabled={submitting}
                              maxLength={14}
                              value={contactNumber}
                              onChange={(e) => setContactNumber(e.target.value)}
                              placeholder="98765 43210"
                              className="w-full h-full px-3.5 bg-transparent text-[#0F172A] placeholder:text-slate-400 text-[15px] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="ags-businessName"
                            className="block text-sm font-bold text-[#0B1F3A] mb-1.5"
                          >
                            Business Name <span className="text-[#EA580C]">*</span>
                          </label>
                          <input
                            id="ags-businessName"
                            type="text"
                            required
                            disabled={submitting}
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            placeholder="તમારા બિઝનેસનું નામ"
                            className="w-full h-12 px-4 rounded-xl border border-slate-300 bg-slate-50/60 text-[#0F172A] placeholder:text-slate-400 text-[15px] focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-[#EA580C] focus:bg-white transition-all"
                          />
                        </div>
                      </div>

                      {errorMsg && (
                        <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                          <AlertCircle size={15} className="shrink-0 mt-0.5" />
                          <span>{errorMsg}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full h-12 px-6 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-70 text-white font-extrabold text-sm sm:text-base shadow-[0_10px_24px_rgba(234,88,12,0.32)] transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                      >
                        {paymentStage === 'creating_order' ? (
                          <>
                            <Loader2 size={18} className="animate-spin" />
                            Opening Secure Payment...
                          </>
                        ) : paymentStage === 'awaiting_payment' ? (
                          <>
                            <Loader2 size={18} className="animate-spin" />
                            Complete Payment in Razorpay...
                          </>
                        ) : paymentStage === 'verifying' ? (
                          <>
                            <Loader2 size={18} className="animate-spin" />
                            Verifying Payment...
                          </>
                        ) : (
                          <>
                            Pay ₹{activePrice} &amp; Reserve Seat
                            <ArrowRight size={17} />
                          </>
                        )}
                      </button>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
                          Secured by Razorpay · UPI, Card &amp; NetBanking
                        </span>
                        <a
                          href="https://wa.me/917359315576?text=Hi%2C%20I%20have%20a%20question%20about%20the%20AI%20Growth%20Session."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:underline"
                        >
                          <MessageCircle size={13} />
                          Questions? WhatsApp +91 73593 15576
                        </a>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. BOLD NAVY IMPACT STRIP (STRONG LIGHT ↔ DARK CONTRAST) ─── */}
      <section className="no-print bg-[#0B1F3A] text-white py-8">
        <div className="container mx-auto px-4 sm:px-6 max-w-[1260px]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-x-0 lg:divide-x divide-white/15">
            {IMPACT_STRIP.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3.5 lg:justify-center lg:px-4">
                <div className="w-11 h-11 rounded-xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-orange-400" />
                </div>
                <div>
                  <p className="text-lg font-extrabold leading-none text-white">{value}</p>
                  <p className="text-xs text-slate-300 mt-1">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. CRISP WHITE CURRICULUM GRID ─── */}
      <section id="agenda" className="no-print py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 max-w-[1260px]">
          <div className="max-w-2xl mb-12">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#EA580C] mb-2">
              What You Will Learn
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold text-[#0B1F3A] leading-[1.35] mb-3"
              style={GUJ_HEADING_STYLE}
            >
              આ સેશનમાં તમે શું શીખશો?
            </h2>
            <p
              className="text-[15px] sm:text-base text-[#334155] leading-[1.75]"
              style={GUJ_BODY_STYLE}
            >
              કોઈ generic theory નહીં — ફક્ત practical systems અને live workflows જે અત્યારે real
              businesses lead generation અને automation માટે વાપરી રહ્યા છે.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {AGENDA_ITEMS.map((item) => (
              <div
                key={item.num}
                className="group rounded-2xl bg-white border border-slate-200 hover:border-[#EA580C] hover:shadow-[0_14px_34px_rgba(11,31,58,0.08)] transition-all p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0B1F3A] group-hover:bg-[#EA580C] text-white font-mono text-sm font-bold transition-colors">
                      {item.num}
                    </span>
                    <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">
                      {item.tag}
                    </span>
                  </div>
                  <h3
                    className="text-[17px] font-bold text-[#0B1F3A] leading-[1.45] mb-2.5"
                    style={GUJ_HEADING_STYLE}
                  >
                    {item.title}
                  </h3>
                </div>
                <p
                  className="text-[14.5px] text-[#475569] leading-[1.7]"
                  style={GUJ_BODY_STYLE}
                >
                  {item.detail}
                </p>
              </div>
            ))}

            {/* Bold Dark Navy CTA Card */}
            <div className="lg:col-span-2 rounded-2xl bg-[#0B1F3A] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-lg">
              <div className="max-w-lg">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/40 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-orange-300 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                  Limited Seats Only · Max 30 Business Owners
                </span>
                <h3 className="text-2xl font-extrabold leading-snug mb-2">
                  {isEarlyBird ? 'First 10 Seats: ₹499' : 'Regular Ticket: ₹999'}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {isEarlyBird ? (
                    <>
                      After 10 seats, regular ticket price is{' '}
                      <strong className="text-white">₹999</strong>. Breakfast, live Q&amp;A &amp;{' '}
                      <strong className="text-orange-300">
                        free 1-to-1 business diagnosis &amp; solution with Jaydeep Kataria
                      </strong>{' '}
                      after the session included.
                    </>
                  ) : (
                    <>
                      First 10 Early Bird seats are filled. Regular ticket price is{' '}
                      <strong className="text-white">₹999</strong>. Breakfast, live Q&amp;A &amp;{' '}
                      <strong className="text-orange-300">
                        free 1-to-1 business diagnosis &amp; solution with Jaydeep Kataria
                      </strong>{' '}
                      after the session included.
                    </>
                  )}
                </p>
              </div>
              <a
                href="#register-form"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-7 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-extrabold transition-colors shrink-0"
              >
                Reserve My Seat
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. CLIENT VIDEO REVIEWS (YOUTUBE SHORTS & INSTAGRAM REELS) ─── */}
      <section id="reviews" className="no-print py-14 md:py-20 bg-slate-50 border-t border-slate-200 overflow-x-clip">
        <style>{`
          #reviews .instagram-media,
          #reviews iframe.instagram-media-rendered {
            margin: 0 auto !important;
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
            border: 0 !important;
            box-shadow: none !important;
            border-radius: 16px !important;
          }
        `}</style>
        <div className="container mx-auto px-2 sm:px-6 max-w-[1260px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-10 px-1 sm:px-0">
            <div className="max-w-2xl">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#EA580C] mb-2">
                Real Client Reviews
              </span>
              <h2
                className="text-2xl sm:text-4xl font-bold text-[#0B1F3A] leading-[1.35] mb-3"
                style={GUJ_HEADING_STYLE}
              >
                Epsilon Technology વિશે clients શું કહે છે?
              </h2>
              <p
                className="text-[15px] sm:text-base text-[#334155] leading-[1.75]"
                style={GUJ_BODY_STYLE}
              >
                અમારી સાથે કામ કરીને businesses ના અનુભવ અને results — સીધા તેમના જ શબ્દોમાં.
              </p>
            </div>

            {/* Desktop arrow controls */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollReviews('left')}
                disabled={activeSlide <= 0}
                aria-label="Previous reviews"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 text-[#0B1F3A] hover:border-[#EA580C] hover:text-[#EA580C] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors shadow-sm cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollReviews('right')}
                disabled={activeSlide >= maxSlide}
                aria-label="Next reviews"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 text-[#0B1F3A] hover:border-[#EA580C] hover:text-[#EA580C] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors shadow-sm cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div
            ref={reviewsScrollRef}
            onScroll={updateSliderMetrics}
            onPointerDown={handleSliderPointerDown}
            onPointerMove={handleSliderPointerMove}
            onPointerUp={handleSliderPointerUp}
            onPointerLeave={handleSliderPointerUp}
            onPointerCancel={handleSliderPointerUp}
            onClickCapture={handleSliderClickCapture}
            className={`flex items-start gap-4 sm:gap-5 overflow-x-auto pb-2 select-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${isDraggingSlider
                ? 'cursor-grabbing snap-none'
                : 'cursor-grab snap-x snap-mandatory scroll-smooth'
              }`}
          >
            {REVIEW_VIDEOS.map((video) => {
              const isYouTube = video.platform === 'youtube';
              const isActive = activeYouTubeId === video.id;
              const isLoaded = isActive && loadedYouTubeId === video.id;

              return (
                <div
                  key={video.id}
                  data-video-id={video.id}
                  data-video-platform={video.platform}
                  className="min-w-full sm:min-w-0 sm:w-[340px] shrink-0 snap-center sm:snap-start flex justify-center"
                >
                  <div className="w-full max-w-[360px] sm:max-w-none rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-[0_14px_34px_rgba(11,31,58,0.08)] transition-shadow">
                    {isYouTube ? (
                      <div className="relative w-full h-[520px] sm:h-[560px] bg-white overflow-hidden">
                        {isActive && (
                          <iframe
                            ref={(el) => {
                              ytIframeRefs.current[video.id] = el;
                            }}
                            data-video-id={video.id}
                            data-video-platform="youtube"
                            src={video.embedUrl}
                            title={video.label}
                            onLoad={() => handleYouTubeIframeLoad(video.id)}
                            className={`absolute inset-0 w-full h-full border-0 transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'
                              }`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                          />
                        )}

                        {/* Thumbnail + smooth play/loading overlay prevents blue/black flash */}
                        <div
                          className={`absolute inset-0 z-10 transition-opacity duration-300 ${isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
                            }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleYouTubePlay(video.id)}
                            aria-label={`Play ${video.label}`}
                            className="group relative w-full h-full block cursor-pointer"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={video.thumbnailUrl}
                              alt={video.label}
                              loading="lazy"
                              draggable={false}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="w-16 h-16 rounded-full bg-[#EA580C] group-hover:bg-[#C2410C] text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-all">
                                {isActive && !isLoaded ? (
                                  <Loader2 size={26} className="animate-spin" />
                                ) : (
                                  <Play size={26} className="fill-white ml-1" />
                                )}
                              </span>
                            </div>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <InstagramReelEmbed
                        key={`${video.id}-${igReloadKeys[video.id] || 0}`}
                        sourceUrl={video.sourceUrl}
                        label={video.label}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile prev/next + dots in one clean row; Desktop shows centered dots */}
          {maxSlide > 0 && (
            <div className="mt-5 sm:mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollReviews('left')}
                disabled={activeSlide <= 0}
                aria-label="Previous review"
                className="sm:hidden w-9 h-9 rounded-full bg-white border border-slate-200 text-[#0B1F3A] disabled:opacity-30 flex items-center justify-center shadow-sm cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>

              <div
                className="flex items-center justify-center gap-2"
                role="tablist"
                aria-label="Review slides"
              >
                {Array.from({ length: maxSlide + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={activeSlide === idx}
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => scrollToSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${activeSlide === idx
                        ? 'w-7 bg-[#EA580C]'
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                      }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollReviews('right')}
                disabled={activeSlide >= maxSlide}
                aria-label="Next review"
                className="sm:hidden w-9 h-9 rounded-full bg-white border border-slate-200 text-[#0B1F3A] disabled:opacity-30 flex items-center justify-center shadow-sm cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── 4B. VERIFIED GOOGLE REVIEWS (5.0 ★) ─── */}
      <section className="no-print py-14 sm:py-16 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 max-w-[1260px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-extrabold uppercase tracking-wider mb-3">
                <Star size={12} className="fill-emerald-600 text-emerald-600" />
                5.0 ★ Google Reviews
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
                What Business Owners &amp; Doctors Say
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Verified 5.0-star client reviews on Google
            </p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
            {(showAllGoogleReviews ? GOOGLE_REVIEWS : GOOGLE_REVIEWS.slice(0, 6)).map((rev) => {
              const initials = rev.name
                .split(/[\s.]+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((part) => part[0]?.toUpperCase() || '')
                .join('');
              return (
                <div
                  key={rev.name}
                  className="break-inside-avoid rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1 text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[11px] font-bold">
                      5.0 ★
                    </span>
                  </div>
                  <p className="text-[13.5px] sm:text-sm text-slate-700 leading-relaxed mb-4">
                    “{rev.text}”
                  </p>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-7 h-7 rounded-full bg-[#0B1F3A] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                        {initials}
                      </span>
                      <span className="text-sm font-extrabold text-[#0B1F3A] truncate">
                        {rev.name}
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-slate-400 shrink-0">
                      {rev.date}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {GOOGLE_REVIEWS.length > 6 && (
            <div className="mt-7 text-center">
              <button
                type="button"
                onClick={() => setShowAllGoogleReviews((v) => !v)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-300 hover:border-[#0B1F3A] text-[#0B1F3A] font-bold text-xs sm:text-sm shadow-sm transition-all cursor-pointer"
              >
                {showAllGoogleReviews
                  ? 'Show Fewer Reviews'
                  : `View All ${GOOGLE_REVIEWS.length} Google Reviews`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── 5. CLEAN CLIENT TRUST BAR ─── */}
      <section className="no-print py-14 sm:py-16 bg-white border-t border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 max-w-[1260px]">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500 text-center mb-9">
            Trusted by organizations across Junagadh &amp; Gujarat
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
            {TRUST_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className={`rounded-2xl border p-2.5 sm:p-3 h-28 sm:h-32 flex items-center justify-center shadow-sm hover:shadow-md transition-all ${logo.darkBg
                    ? 'bg-black border-slate-800 hover:border-[#EA580C]/60'
                    : 'bg-white border-slate-200 hover:border-[#EA580C]/40'
                  }`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={encodeURI(logo.src)}
                    alt={logo.name}
                    fill
                    unoptimized
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FLOATING WHATSAPP BUTTON (+91 73593 15576) ─── */}
      <a
        href="https://wa.me/917359315576?text=Hi%2C%20I%20want%20to%20know%20more%20about%20the%20AI%20Growth%20Session."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp +91 73593 15576"
        className="no-print fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/30 transition-all hover:scale-105"
      >
        <MessageCircle size={18} className="shrink-0" />
        <span>WhatsApp Us</span>
      </a>
    </div>
  );
}
