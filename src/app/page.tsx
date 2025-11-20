'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { 
  Menu,
  X,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Briefcase,
  Code,
  Palette,
  TrendingUp,
  Users,
  Zap,
  Shield,
  Globe,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  Star,
  ChevronDown,
  ChevronUp,
  Send,
  Clock,
  Award,
  Target,
  Rocket,
  FileText,
  Settings,
  Heart,
  ExternalLink
} from 'lucide-react';

const SparkCanvasWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [selectedPlan, setSelectedPlan] = useState('');
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [orderForm, setOrderForm] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    plan: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [showStickyButton, setShowStickyButton] = useState(false);

  const { scrollY } = useScroll();
  const heroRef = useRef(null);
  const pricingRef = useRef(null);
  const howItWorksRef = useRef(null);
  const samplesRef = useRef(null);
  const faqRef = useRef(null);
  const contactRef = useRef(null);

  const heroInView = useInView(heroRef);
  const pricingInView = useInView(pricingRef);
  const howItWorksInView = useInView(howItWorksRef);
  const samplesInView = useInView(samplesRef);
  const faqInView = useInView(faqRef);
  const contactInView = useInView(contactRef);

  // Show sticky button after scrolling past hero
  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setShowStickyButton(latest > 600);
    });
    return unsubscribe;
  }, [scrollY]);

  const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrderClick = (planName: string) => {
    setSelectedPlan(planName);
    setOrderForm(prev => ({ ...prev, plan: planName }));
    setIsOrderModalOpen(true);
    setIsMenuOpen(false);
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await fetch('/api/portfolio-enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderForm),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitMessage('Thank you! We will contact you within a few hours.');
        setOrderForm({
          name: '',
          email: '',
          phone: '',
          course: '',
          plan: '',
          message: ''
        });
        setTimeout(() => {
          setIsOrderModalOpen(false);
          setSubmitMessage('');
        }, 3000);
      } else {
        setSubmitMessage(data.error || 'Failed to submit. Please try again.');
      }
    } catch (error) {
      setSubmitMessage('Failed to submit. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const pricingPlans = [
    {
      name: 'Starter Portfolio',
      price: '₹1000',
      tag: 'Best for tight budgets',
      popular: false,
      features: [
        'Single-page portfolio',
        'About, Skills, up to 3 Projects, Contact',
        'No revisions',
        'Lifetime hosting included',
        'Delivery in 3 days'
      ],
      buttonText: 'Start with Starter – ₹1000',
      gradient: 'from-gray-600 to-gray-800'
    },
    {
      name: 'Growth Portfolio',
      price: '₹2300',
      tag: 'Most Popular',
      popular: true,
      features: [
        'Up to 2 sections/pages',
        'Up to 5 projects',
        '1 revision included',
        'Lifetime hosting included',
        'Delivery in 5–7 days'
      ],
      buttonText: 'Choose Popular – ₹2300',
      gradient: 'from-purple-600 to-blue-600'
    },
    {
      name: 'Placement Ready Pro',
      price: '₹3500',
      tag: 'For serious job hunters',
      popular: false,
      features: [
        'Multi-section portfolio (Home, Projects, About, Contact)',
        'Case-study style projects',
        'Up to 3 revisions',
        'Lifetime hosting included',
        'Delivery in 7–10 days'
      ],
      buttonText: 'Go Pro – ₹3500',
      gradient: 'from-orange-600 to-red-600'
    }
  ];

  const whyPortfolios = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Showcase Projects Better Than a Resume',
      description: 'Let recruiters see your actual work, skills, and achievements in action. A portfolio tells your story better than any CV.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Share2 className="w-8 h-8" />,
      title: 'Share One Link on Resume, LinkedIn, WhatsApp',
      description: 'Just one portfolio link replaces multiple attachments. Easy to share, easy to access, always professional.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Stand Out in Campus Placements & Off-Campus Jobs',
      description: 'While others submit boring resumes, you showcase a professional website. HR teams notice and remember you.',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Looks Professional When HR Checks Your Profile',
      description: 'When recruiters Google you (they always do), they find a polished portfolio that proves you\'re serious.',
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  const howItWorks = [
    {
      step: 1,
      icon: <Target className="w-12 h-12" />,
      title: 'Pick a Plan',
      description: 'Choose Starter, Growth, or Placement Ready Pro based on your needs and budget.'
    },
    {
      step: 2,
      icon: <FileText className="w-12 h-12" />,
      title: 'Share Your Details',
      description: 'We send a simple form/WhatsApp template to fill (about, skills, projects, photos, links).'
    },
    {
      step: 3,
      icon: <Code className="w-12 h-12" />,
      title: 'We Design & Build',
      description: 'We create your portfolio and share a preview link for your review.'
    },
    {
      step: 4,
      icon: <Rocket className="w-12 h-12" />,
      title: 'Review & Go Live',
      description: 'Based on your plan, we do revisions (0 / 1 / 3), then host your final website.'
    }
  ];

  const samplePortfolios = [
    {
      name: 'Priya Sharma',
      course: 'Computer Science Engineering',
      type: 'Developer',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=300&fit=crop',
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      name: 'Rahul Kumar',
      course: 'Information Technology',
      type: 'Full Stack Developer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      gradient: 'from-green-500 to-teal-600'
    },
    {
      name: 'Anjali Patel',
      course: 'B.Sc. Data Science',
      type: 'Data Analyst',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=300&fit=crop',
      gradient: 'from-orange-500 to-red-600'
    },
    {
      name: 'Amit Singh',
      course: 'MBA Marketing',
      type: 'Business Analyst',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=300&fit=crop',
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      name: 'Neha Gupta',
      course: 'B.Com Honors',
      type: 'Finance Professional',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop',
      gradient: 'from-indigo-500 to-blue-600'
    },
    {
      name: 'Karan Verma',
      course: 'Mechanical Engineering',
      type: 'Design Engineer',
      image: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&h=300&fit=crop',
      gradient: 'from-cyan-500 to-blue-600'
    }
  ];

  const targetAudience = [
    {
      icon: <GraduationCap className="w-12 h-12" />,
      title: 'B.Tech / Engineering Students',
      description: 'Perfect for showcasing projects, internships, and technical skills to land dream campus placements.'
    },
    {
      icon: <BookOpen className="w-12 h-12" />,
      title: 'Degree / B.Com / B.Sc Students',
      description: 'Build credibility with a professional online presence that makes you stand out in job applications.'
    },
    {
      icon: <Briefcase className="w-12 h-12" />,
      title: 'MBA / PG Students',
      description: 'Display your business acumen, projects, and leadership experience in a modern, impressive format.'
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Job Seekers / Freshers / Interns',
      description: 'Whether you\'re applying for internships or first jobs, a portfolio makes you memorable.'
    }
  ];

  const testimonials = [
    {
      name: 'Sneha Reddy',
      course: 'B.Tech CSE',
      college: 'IIT Hyderabad',
      content: 'My portfolio helped me land 3 internship offers! HR teams were really impressed with the professional design.',
      rating: 5
    },
    {
      name: 'Rohit Sharma',
      course: 'MBA Marketing',
      college: 'IIM Ahmedabad',
      content: 'Best investment for my career. The portfolio showcased my projects better than any resume could.',
      rating: 5
    },
    {
      name: 'Priya Patel',
      course: 'B.Sc. Data Science',
      college: 'Delhi University',
      content: 'Got placed in a top MNC within 2 weeks of my portfolio going live. Highly recommended!',
      rating: 5
    },
    {
      name: 'Amit Kumar',
      course: 'Mechanical Engineering',
      college: 'NIT Warangal',
      content: 'The Growth Plan was perfect for me. Professional design, one revision, and great support.',
      rating: 5
    }
  ];

  const faqs = [
    {
      question: 'How do I share my details for portfolio?',
      answer: 'After you choose a plan, we share a simple Google Form or WhatsApp template. You just fill in your details: about yourself, skills, projects (with descriptions), photos, and any links you want to include.'
    },
    {
      question: 'What is the difference between Starter, Growth, and Placement Ready Pro plans?',
      answer: 'Starter (₹1000): Single-page portfolio, no revisions. Growth (₹2300): Up to 2 pages, 1 revision, more projects. Placement Ready Pro (₹3500): Multi-section portfolio, case-study style, up to 3 revisions.'
    },
    {
      question: 'Can I update my portfolio later?',
      answer: 'Yes! You can request updates at any time. Minor text/photo changes are charged nominally. Major redesigns can be done at discounted rates for existing clients.'
    },
    {
      question: 'How long will you host my portfolio?',
      answer: 'We include 1 year of free hosting with all plans. After that, it\'s just ₹500/year to continue hosting. You also get the option to download all files if you want to host elsewhere.'
    },
    {
      question: 'What if I don\'t have many projects?',
      answer: 'No problem! We can showcase your skills, academic achievements, certifications, internships, or even course projects effectively. Quality matters more than quantity.'
    },
    {
      question: 'Can you help me write content?',
      answer: 'Yes, we offer content writing assistance at extra cost. We can help you write professional descriptions for your projects and about section that impresses recruiters.'
    },
    {
      question: 'What tools/technologies do you use?',
      answer: 'We build modern, fast portfolios using HTML, CSS, JavaScript, and popular frameworks like React. All portfolios are mobile-responsive and SEO-friendly.'
    },
    {
      question: 'Do you give source code?',
      answer: 'With Placement Ready Pro plan, you get the complete source code. With Starter and Growth plans, we provide hosting but source code is available at additional cost.'
    },
    {
      question: 'Is payment one-time or monthly?',
      answer: 'Portfolio creation is a one-time payment. Hosting is included free for the first year, then ₹500/year if you want to continue with our hosting.'
    },
    {
      question: 'Can non-tech students also take this?',
      answer: 'Absolutely! We create portfolios for all streams - engineering, management, arts, science, commerce. Every student benefits from having a professional online presence.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full bg-black/20 backdrop-blur-md z-50 border-b border-white/10"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <img 
                src="/sparkcanvas-logo.png" 
                alt="SparkCanvas Logo"
                className="w-8 h-8 rounded-lg"
              />
              <span className="font-bold text-xl">SparkCanvas</span>
            </motion.div>

            <div className="hidden md:flex items-center space-x-8">
              {[
                { name: 'Home', ref: heroRef },
                { name: 'Plans', ref: pricingRef },
                { name: 'Samples', ref: samplesRef },
                { name: 'How It Works', ref: howItWorksRef },
                { name: 'FAQ', ref: faqRef },
                { name: 'Contact', ref: contactRef }
              ].map((item) => (
                <motion.button
                  key={item.name}
                  onClick={() => item.ref && scrollToSection(item.ref)}
                  className="text-white/80 hover:text-white transition-colors font-medium"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.name}
                </motion.button>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection(contactRef)}
              className="hidden md:flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full"
            >
              <Sparkles className="w-4 h-4" />
              <span>Get My Portfolio</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-black/40 backdrop-blur-md border-t border-white/10"
            >
              <div className="px-4 py-2 space-y-1">
                {[
                  { name: 'Home', ref: heroRef },
                  { name: 'Why Portfolio?', ref: whyPortfolioRef },
                  { name: 'Plans', ref: pricingRef },
                  { name: 'Samples', ref: samplesRef },
                  { name: 'How It Works', ref: howItWorksRef },
                  { name: 'FAQ', ref: faqRef },
                  { name: 'Contact', ref: contactRef }
                ].map((item) => (
                  <motion.button
                    key={item.name}
                    onClick={() => {
                      if (item.name === 'Why Portfolio?') {
                        scrollToSection(whyPortfolioRef);
                      } else if (item.ref) {
                        scrollToSection(item.ref);
                      }
                      setIsMenuOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md font-medium"
                    whileHover={{ x: 10 }}
                  >
                    {item.name}
                  </motion.button>
                ))}
                <motion.button
                  onClick={() => {
                    scrollToSection(contactRef);
                    setIsMenuOpen(false);
                  }}
                  className="w-full mt-4 flex items-center justify-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Get My Portfolio</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-16 pb-20">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center lg:text-left lg:grid lg:grid-cols-2 gap-8 items-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <motion.h1 
                className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Stand Out With a Professional Portfolio
                <br />
                <span className="text-xl md:text-2xl lg:text-3xl">Built For Students</span>
              </motion.h1>
              
              <motion.p 
                className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                We design and host stunning, recruiter-friendly portfolios so you can focus on your career.
              </motion.p>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <motion.a
                  href="https://wa.me/919876543210?text=Hi!%20I%20want%20to%20get%20a%20professional%20portfolio%20from%20SparkCanvas"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(147, 51, 234, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-full shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Get My Portfolio on WhatsApp</span>
                </motion.a>
                
                <motion.button
                  whileHover={{ scale: 1.05, borderColor: "#9333ea" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection(pricingRef)}
                  className="px-5 py-2.5 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full shadow-lg border-2 border-white/20"
                >
                  View Plans
                </motion.button>
              </motion.div>

              <motion.p 
                className="text-cyan-400 font-semibold text-lg mb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                🚀 Starting at just ₹1000 – perfect for students
              </motion.p>

              <motion.p 
                className="text-white/60 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                Ideal for B.Tech, Degree, MBA, MCA, Diploma & all students
              </motion.p>

              {/* Floating Feature Cards */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  { icon: <Award className="w-5 h-5" />, text: 'Fresher Ready' },
                  { icon: <Briefcase className="w-5 h-5" />, text: 'Internship Friendly' },
                  { icon: <Users className="w-5 h-5" />, text: 'HR-Approved Design' }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center border border-white/20"
                  >
                    <div className="flex flex-col items-center space-y-1">
                      <div className="text-cyan-400">{feature.icon}</div>
                      <span className="text-xs text-white/80">{feature.text}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <img 
                src="/hero-mockup.png" 
                alt="Portfolio Website Mockup"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg animate-pulse">
                <Sparkles className="w-12 h-12" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section ref={pricingRef} className="py-16 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={pricingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Simple, Student-Friendly Plans
            </h2>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto">
              Affordable pricing with clear deliverables. No hidden charges.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={pricingInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: plan.popular ? 1.05 : 1.02,
                  y: plan.popular ? -10 : -5
                }}
                className={`relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border ${
                  plan.popular 
                    ? 'border-purple-400 shadow-2xl shadow-purple-500/20' 
                    : 'border-white/20 hover:border-white/40'
                } transition-all duration-300`}
              >
                {plan.popular && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                  >
                    <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </motion.div>
                )}

                <div className={`text-center mb-8 ${plan.popular ? 'mt-4' : ''}`}>
                  <h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3>
                  <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text mb-4">
                    {plan.price}
                  </div>
                  <div className="text-cyan-400 text-sm font-medium">{plan.tag}</div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start text-white/80">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-3 mt-1 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection(contactRef)}
                  className={`w-full py-2.5 rounded-lg font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {plan.buttonText}
                </motion.button>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={pricingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <p className="text-white/60 mb-4">
              Custom requirements? Contact us on WhatsApp for a custom quote.
            </p>
            <p className="text-white/60 text-sm">
              UPI / Netbanking / other methods – details will be shared after plan selection.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section ref={howItWorksRef} className="py-16 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={howItWorksInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              How It Works (Super Simple)
            </h2>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto">
              Get your professional portfolio in just 4 easy steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={howItWorksInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-20 h-20 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg"
                >
                  {step.icon}
                </motion.div>
                <div className="text-3xl font-bold text-cyan-400 mb-4">0{step.step}</div>
                <h3 className="text-xl font-bold mb-4 text-white">{step.title}</h3>
                <p className="text-white/70">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={howItWorksInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mt-12"
          >
            <motion.a
              href="https://wa.me/919876543210?text=Hi!%20I%20want%20to%20start%20my%20portfolio%20process"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(34, 197, 94, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-full shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="sr-only">WhatsApp</a>
              <span>Start Process on WhatsApp</span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Sample Portfolios Section */}
      <section ref={samplesRef} className="py-16 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={samplesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              See Sample Portfolio Styles
            </h2>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto">
              Designs that feel fresh, modern, and recruiter-friendly.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={samplesInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          >
            {samplePortfolios.map((sample, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  y: -10,
                  boxShadow: "0 30px 60px rgba(0,0,0,0.3)"
                }}
                className="group relative bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:border-white/40 transition-all duration-300"
              >
                <div className={`h-48 bg-gradient-to-r ${sample.gradient} relative overflow-hidden`}>
                  <img 
                    src={sample.image} 
                    alt={sample.name}
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.a
                    href="https://wa.me/919876543210?text=Hi!%20I%20want%20to%20see%20this%20portfolio%20style"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-white font-semibold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg"
                  >
                    View Sample
                  </motion.a>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-white">{sample.name}</h3>
                  <p className="text-white/70 mb-3">{sample.course}</p>
                  <span className="inline-block px-3 py-1 bg-white/20 text-cyan-400 text-sm rounded-full">
                    {sample.type}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={samplesInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center text-white/60"
          >
            These are just styles. Your portfolio will be personalised for your profile.
          </motion.p>
        </div>
      </section>

      {/* Who Is This For Section */}
      <section className="py-16 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Perfect For…
            </h2>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto">
              Every student can benefit from a professional online presence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {targetAudience.map((audience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300 text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6"
                >
                  {audience.icon}
                </motion.div>
                <h3 className="text-xl font-bold mb-4 text-white">{audience.title}</h3>
                <p className="text-white/70 leading-relaxed">{audience.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              What Students Say
            </h2>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto">
              Real stories from real students who transformed their careers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-white/80 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-white/60 text-sm">{testimonial.course}</div>
                  <div className="text-cyan-400 text-xs">{testimonial.college}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={faqRef} className="py-16 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-white/70">
              Got questions? We've got answers
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={faqInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.05 }}
                className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden"
              >
                <motion.button
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between"
                >
                  <span className="font-semibold text-white pr-4">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  </motion.div>
                </motion.button>
                
                <AnimatePresence>
                  {expandedFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-4"
                    >
                      <p className="text-white/70 leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="py-16 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={contactInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Ready to Build Your Portfolio?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Tell us your plan choice and we'll guide you step by step.
            </p>

            <motion.a
              href="https://wa.me/919876543210?text=Hi!%20I%20want%20to%20build%20my%20professional%20portfolio"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(34, 197, 94, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-full shadow-lg mb-8"
            >
              <MessageCircle className="w-5 h-5" />
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="sr-only">WhatsApp</a>
              <span>Message on WhatsApp to Start</span>
            </motion.a>

            <p className="text-white/60 text-sm mb-12">
              We usually reply within a few hours.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={contactInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
          >
            <form onSubmit={handleOrderSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={orderForm.name}
                    onChange={(e) => setOrderForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={orderForm.email}
                    onChange={(e) => setOrderForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={orderForm.phone}
                    onChange={(e) => setOrderForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Course / Stream
                  </label>
                  <input
                    type="text"
                    value={orderForm.course}
                    onChange={(e) => setOrderForm(prev => ({ ...prev, course: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="B.Tech CSE, MBA, etc."
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Which plan are you interested in?
                </label>
                <select
                  value={orderForm.plan}
                  onChange={(e) => setOrderForm(prev => ({ ...prev, plan: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="" className="bg-gray-800">Select a plan</option>
                  <option value="Starter Portfolio" className="bg-gray-800">Starter Portfolio - ₹1000</option>
                  <option value="Growth Portfolio" className="bg-gray-800">Growth Portfolio - ₹2300</option>
                  <option value="Placement Ready Pro" className="bg-gray-800">Placement Ready Pro - ₹3500</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Message *
                </label>
                <textarea
                  required
                  value={orderForm.message}
                  onChange={(e) => setOrderForm(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows={4}
                  placeholder="Tell us about your requirements..."
                />
              </div>

              {submitMessage && (
                <div className={`p-4 rounded-lg text-sm ${
                  submitMessage.includes('Thank you') 
                    ? 'bg-green-500/20 text-green-400 border border-green-400/30' 
                    : 'bg-red-500/20 text-red-400 border border-red-400/30'
                }`}>
                  {submitMessage}
                </div>
              )}

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-md border-t border-white/10 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img 
                  src="/sparkcanvas-logo.png" 
                  alt="SparkCanvas Logo"
                  className="w-8 h-8 rounded-lg"
                />
                <span className="font-bold text-xl">SparkCanvas</span>
              </div>
              <p className="text-white/60">
                Building professional portfolios for students to showcase their skills and land dream opportunities.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
              <ul className="space-y-2 text-white/60">
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing Plans</a></li>
                <li><a href="#samples" className="hover:text-white transition-colors">Sample Portfolios</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Services</h4>
              <ul className="space-y-2 text-white/60">
                <li><a href="https://wa.me/919876543210?text=Hi!%20I%20want%20portfolio%20design" className="hover:text-white transition-colors">Portfolio Design</a></li>
                <li><a href="https://wa.me/919876543210?text=Hi!%20I%20want%20resume%20building" className="hover:text-white transition-colors">Resume Building</a></li>
                <li><a href="https://wa.me/919876543210?text=Hi!%20I%20want%20LinkedIn%20optimization" className="hover:text-white transition-colors">LinkedIn Optimization</a></li>
                <li><a href="https://wa.me/919876543210?text=Hi!%20I%20want%20career%20counseling" className="hover:text-white transition-colors">Career Counseling</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Connect With Us</h4>
              <div className="flex space-x-4 mb-4">
                <motion.a
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white"
                >
                  <MessageCircle className="w-5 h-5" />
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="sr-only">WhatsApp</a>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20"
                >
                  <Mail className="w-5 h-5" />
                </motion.a>
              </div>
              <p className="text-white/60 text-sm">
                © 2024 SparkCanvas. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky WhatsApp Button */}
      <AnimatePresence>
        {showStickyButton && (
          <motion.a
            href="https://wa.me/919876543210?text=Hi!%20I%20want%20to%20get%20a%20professional%20portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center text-white shadow-lg z-50"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <MessageCircle className="w-5 h-5" />
          </motion.a>
        )}
      </AnimatePresence>

      {/* Order Modal */}
      <AnimatePresence>
        {isOrderModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setIsOrderModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-br from-slate-900 to-purple-900 rounded-2xl p-8 max-w-md w-full border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Start Your Portfolio Journey
              </h3>
              
              <div className="mb-6 p-4 bg-white/10 rounded-lg border border-white/20">
                <p className="text-white font-semibold">Selected Plan: {selectedPlan}</p>
                <p className="text-white/60 text-sm">We'll contact you within a few hours to get started.</p>
              </div>

              <div className="space-y-4">
                <motion.a
                  href="https://wa.me/919876543210?text=Hi!%20I%20want%20to%20order%20the%20${encodeURIComponent(selectedPlan)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-lg flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-5 h-5" />
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="sr-only">WhatsApp</a>
                  <span>Continue on WhatsApp</span>
                </motion.a>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setIsOrderModalOpen(false);
                    scrollToSection(contactRef);
                  }}
                  className="w-full py-3 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition-colors"
                >
                  Fill Contact Form Instead
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsOrderModalOpen(false)}
                  className="w-full py-3 text-white/60 hover:text-white transition-colors"
                >
                  Maybe Later
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Add missing icons
const Share2 = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
  </svg>
);

const BookOpen = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

export default SparkCanvasWebsite;