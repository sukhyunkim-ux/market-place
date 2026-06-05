/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, FormEvent } from 'react';
import { 
  Search, ChevronDown, Check, X, Star, Flame, 
  Video, Mic, FileText, Image, Layers, ArrowUpDown, 
  ChevronLeft, ChevronRight, Copy, Mail, Download, 
  ExternalLink, Globe, Database, Sparkles, Filter, Info, Play,
  Heart, Car, BookOpen, Grid, List, Languages
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ALL_DATASETS } from './mockData';
import { Dataset, DatasetType } from './types';

export default function App() {
  // State for search and filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);

  // AI Hub Visual layout states
  const [mainTab, setMainTab] = useState<'open' | 'package'>('open');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');

  // Sorting state
  const [sortField, setSortField] = useState<'title' | 'amount' | 'type' | 'locale' | null>(null);
  const [sortAscending, setSortAscending] = useState(true);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Interactive drawer state for dataset inspections
  const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(null);

  // Mock Request Custom brief state
  const [showRequestBriefModal, setShowRequestBriefModal] = useState(false);
  const [briefSubmitted, setBriefSubmitted] = useState(false);
  const [briefTargetLanguage, setBriefTargetLanguage] = useState('');
  const [briefDomain, setBriefDomain] = useState('');
  const [briefNotes, setBriefNotes] = useState('');

  // Dropdown UI expand state
  const [activeDropdown, setActiveDropdown] = useState<'type' | 'language' | 'domain' | null>(null);

  // Mock Inquiry inside Detail Drawer state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryNotes, setInquiryNotes] = useState('');
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Compute list of unique languages/locales and domains dynamically for the dropdown list
  const domainsList = useMemo(() => {
    const list = new Set<string>();
    ALL_DATASETS.forEach(d => d.domains.forEach(dom => list.add(dom)));
    return Array.from(list);
  }, []);

  const languagesList = useMemo(() => {
    const list = new Set<string>();
    ALL_DATASETS.forEach(d => {
      if (d.locale && d.locale !== 'N/A') {
        const primary = d.locale.split('-')[0].toUpperCase();
        list.add(primary);
      }
      if (d.languages) {
        d.languages.forEach(l => {
          if (l.includes('Korean')) list.add('KO');
          if (l.includes('English')) list.add('EN');
          if (l.includes('Spanish')) list.add('ES');
          if (l.includes('Thai')) list.add('TH');
          if (l.includes('Hindi')) list.add('HI');
          if (l.includes('Arabic')) list.add('AR');
        });
      }
    });
    return Array.from(list);
  }, []);

  const typesList: DatasetType[] = ['video', 'audio', 'text', 'image', '3D / Multimodal'];

  // Handle suggested filter pill clicks
  const handleSuggestedFilter = (filterType: 'healthcare-image' | 'hindi-audio' | 'arabic-text') => {
    // Clear other queries to make it highly targeted
    setSearchQuery('');
    if (filterType === 'healthcare-image') {
      setSelectedDomain('Healthcare');
      setSelectedType('image');
      setSelectedLanguage(null);
    } else if (filterType === 'hindi-audio') {
      setSelectedDomain(null);
      setSelectedType('audio');
      setSelectedLanguage('HI');
    } else if (filterType === 'arabic-text') {
      setSelectedDomain(null);
      setSelectedType('text');
      setSelectedLanguage('AR');
    }
    setCurrentPage(1);
    setActiveDropdown(null);
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedType(null);
    setSelectedLanguage(null);
    setSelectedDomain(null);
    setSortField(null);
    setCurrentPage(1);
  };

  // Filtering list
  const filteredDatasets = useMemo(() => {
    return ALL_DATASETS.filter(d => {
      // In 'package' (데이터패키지) mode, we focus on larger compiled corpora, meetings, or hot bundles
      if (mainTab === 'package') {
        const isPackage = d.isHot || d.isNew || d.amount.includes('K') || d.amount.includes('hours') || d.amount.includes('lessons');
        if (!isPackage) return false;
      }

      // Don't show isNew or isHot listed widgets on the main paginated list unless user specifically searches for them
      // This maps the UI separation perfectly!
      if (d.isNew || d.isHot) {
        // Only include in search if there's an active query/type filter or tab filter, otherwise keep main catalog tidy
        if (!searchQuery && !selectedType && !selectedLanguage && !selectedDomain && mainTab === 'open') {
          return false;
        }
      }

      // Search matches
      const query = searchQuery.toLowerCase();
      const matchesSearch = !searchQuery || 
        d.title.toLowerCase().includes(query) ||
        d.description.toLowerCase().includes(query) ||
        d.domains.some(dom => dom.toLowerCase().includes(query)) ||
        d.locale.toLowerCase().includes(query) ||
        (d.languages && d.languages.some(lang => lang.toLowerCase().includes(query)));

      // Type match
      const matchesType = !selectedType || d.type.toLowerCase() === selectedType.toLowerCase();

      // Domain match
      const matchesDomain = !selectedDomain || d.domains.includes(selectedDomain);

      // Language match
      let matchesLang = true;
      if (selectedLanguage) {
        const langCode = selectedLanguage.toLowerCase();
        const hasLocaleMatch = d.locale.toLowerCase().includes(langCode);
        const hasLangMatch = d.languages && d.languages.some(l => 
          l.toLowerCase().includes(langCode) || 
          (langCode === 'ar' && l.toLowerCase().includes('arabic')) ||
          (langCode === 'ko' && l.toLowerCase().includes('korean')) ||
          (langCode === 'en' && l.toLowerCase().includes('english')) ||
          (langCode === 'es' && l.toLowerCase().includes('spanish')) ||
          (langCode === 'th' && l.toLowerCase().includes('thai')) ||
          (langCode === 'hi' && l.toLowerCase().includes('hindi'))
        );
        matchesLang = hasLocaleMatch || !!hasLangMatch;
      }

      return matchesSearch && matchesType && matchesDomain && matchesLang;
    });
  }, [searchQuery, selectedType, selectedLanguage, selectedDomain, mainTab]);

  // Sorting list
  const sortedDatasets = useMemo(() => {
    const cloned = [...filteredDatasets];
    if (!sortField) return cloned;

    cloned.sort((a, b) => {
      let valA = '';
      let valB = '';

      if (sortField === 'title') {
        valA = a.title.toLowerCase();
        valB = b.title.toLowerCase();
      } else if (sortField === 'amount') {
        valA = a.amount.toLowerCase();
        valB = b.amount.toLowerCase();
      } else if (sortField === 'type') {
        valA = a.type.toLowerCase();
        valB = b.type.toLowerCase();
      } else if (sortField === 'locale') {
        valA = a.locale.toLowerCase();
        valB = b.locale.toLowerCase();
      }

      if (valA < valB) return sortAscending ? -1 : 1;
      if (valA > valB) return sortAscending ? 1 : -1;
      return 0;
    });

    return cloned;
  }, [filteredDatasets, sortField, sortAscending]);

  // Paginated elements
  const paginatedDatasets = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedDatasets.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedDatasets, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(sortedDatasets.length / itemsPerPage) || 1;

  // Sync current page bounds to prevent empty lists
  if (currentPage > totalPages) {
    setCurrentPage(totalPages);
  }

  // Handle sort toggle
  const handleSort = (field: 'title' | 'amount' | 'type' | 'locale') => {
    if (sortField === field) {
      setSortAscending(!sortAscending);
    } else {
      setSortField(field);
      setSortAscending(true);
    }
  };

  // Tag style map matching Sophisticated Light
  const getDomainStyles = (domain: string) => {
    const norm = domain.toLowerCase();
    if (norm.includes('health') || norm.includes('medical')) {
      return 'bg-emerald-50 text-emerald-700 border border-emerald-250/60';
    }
    if (norm.includes('meet')) {
      return 'bg-blue-50 text-blue-700 border border-blue-250/60';
    }
    if (norm.includes('entertainment') || norm.includes('animation') || norm.includes('video cast')) {
      return 'bg-rose-50 text-rose-700 border border-rose-250/60';
    }
    if (norm.includes('academic') || norm.includes('news')) {
      return 'bg-indigo-50 text-indigo-700 border border-indigo-250/60';
    }
    if (norm.includes('stock')) {
      return 'bg-amber-50 text-amber-700 border border-amber-250/60';
    }
    if (norm.includes('culinary')) {
      return 'bg-orange-50 text-orange-700 border border-orange-250/60';
    }
    if (norm.includes('call center')) {
      return 'bg-teal-50 text-teal-700 border border-teal-250/60';
    }
    if (norm.includes('robot')) {
      return 'bg-purple-50 text-purple-700 border border-purple-250/60';
    }
    if (norm.includes('lidar') || norm.includes('3d')) {
      return 'bg-cyan-50 text-cyan-700 border border-cyan-250/60';
    }
    return 'bg-slate-100 text-slate-700 border border-slate-200';
  };

  // Icon selector based on type with premium blue branding
  const getTypeIcon = (type: DatasetType) => {
    switch (type) {
      case 'video':
        return <Video className="w-4 h-4 text-blue-600" />;
      case 'audio':
        return <Mic className="w-4 h-4 text-blue-600" />;
      case 'text':
        return <FileText className="w-4 h-4 text-blue-600" />;
      case 'image':
        return <Image className="w-4 h-4 text-blue-600" />;
      case '3D / Multimodal':
        return <Layers className="w-4 h-4 text-blue-600" />;
    }
  };

  const getCategoryIcon = (iconName: string, isActive: boolean) => {
    const cls = isActive ? "text-white" : "text-[#0052fb]";
    switch(iconName) {
      case 'ALL':
        return <div className={`font-black text-[10px] sm:text-xs tracking-tighter ${isActive ? 'text-white font-extrabold' : 'text-[#0052fb] font-extrabold'}`}>ALL</div>;
      case 'KO':
        return <Languages className={`w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] ${cls}`} />;
      case 'VIDEO':
        return <Video className={`w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] ${cls}`} />;
      case 'ROBOT':
        return <Layers className={`w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] ${cls}`} />;
      case 'HEALTH':
        return <Heart className={`w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] ${cls}`} />;
      case 'CAR':
        return <Car className={`w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] ${cls}`} />;
      case 'FIRE':
        return <Flame className={`w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] ${cls}`} />;
      case 'CULTURE':
        return <BookOpen className={`w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] ${cls}`} />;
      default:
        return <Database className={`w-[18px] h-[18px] ${cls}`} />;
    }
  };

  // Sidebar widget items filter
  const newDatasets = useMemo(() => {
    return ALL_DATASETS.filter(d => d.isNew);
  }, []);

  const hotDatasets = useMemo(() => {
    return ALL_DATASETS.filter(d => d.isHot);
  }, []);

  // Copy sample to clipboard simulation
  const handleCopySample = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  // Submit mock inquiry
  const handleSendInquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!inquiryEmail) return;
    setInquirySuccess(true);
    setTimeout(() => {
      setInquirySuccess(false);
      setInquiryName('');
      setInquiryEmail('');
      setInquiryNotes('');
    }, 4000);
  };

  // Submit custom brief request logic
  const handleSendBrief = (e: FormEvent) => {
    e.preventDefault();
    setBriefSubmitted(true);
    setTimeout(() => {
      setBriefSubmitted(false);
      setShowRequestBriefModal(false);
      setBriefTargetLanguage('');
      setBriefDomain('');
      setBriefNotes('');
    }, 4000);
  };

  // Korean Category board definition with dynamic icons and counts
  const categoriesDef = useMemo(() => {
    return [
      {
        id: 'all',
        label: '전체',
        sub: 'All Datasets',
        count: ALL_DATASETS.length,
        icon: 'ALL',
        onClick: () => {
          setSelectedDomain(null);
          setSelectedType(null);
          setSelectedLanguage(null);
          setCurrentPage(1);
        },
        isActive: !selectedDomain && !selectedType && !selectedLanguage,
      },
      {
        id: 'korean',
        label: '한국어',
        sub: 'Korean NLP',
        count: ALL_DATASETS.filter(d => d.locale === 'KO' || (d.languages && d.languages.some(l => l.toLowerCase().includes('korean')))).length,
        icon: 'KO',
        onClick: () => {
          setSelectedLanguage('KO');
          setSelectedDomain(null);
          setSelectedType(null);
          setCurrentPage(1);
        },
        isActive: selectedLanguage === 'KO',
      },
      {
        id: 'multimedia',
        label: '영상·이미지',
        sub: 'Media / Multimodal',
        count: ALL_DATASETS.filter(d => d.type === 'video' || d.type === 'image' || d.type === '3D / Multimodal').length,
        icon: 'VIDEO',
        onClick: () => {
          setSelectedType('video');
          setSelectedLanguage(null);
          setSelectedDomain(null);
          setCurrentPage(1);
        },
        isActive: selectedType === 'video' || selectedType === 'image',
      },
      {
        id: 'robot',
        label: '로봇·피지컬 AI',
        sub: 'Robot & AI',
        count: ALL_DATASETS.filter(d => d.domains.includes('Robot') || d.domains.includes('Lidar')).length,
        icon: 'ROBOT',
        onClick: () => {
          setSelectedDomain('Robot');
          setSelectedType(null);
          setSelectedLanguage(null);
          setCurrentPage(1);
        },
        isActive: selectedDomain === 'Robot',
      },
      {
        id: 'healthcare',
        label: '헬스케어',
        sub: 'Healthcare',
        count: ALL_DATASETS.filter(d => d.domains.includes('Healthcare')).length,
        icon: 'HEALTH',
        onClick: () => {
          setSelectedDomain('Healthcare');
          setSelectedType(null);
          setSelectedLanguage(null);
          setCurrentPage(1);
        },
        isActive: selectedDomain === 'Healthcare',
      },
      {
        id: 'transport',
        label: '교통물류',
        sub: 'Logistics / Driving',
        count: ALL_DATASETS.filter(d => d.domains.includes('Meetings') || d.domains.some(dom => dom.toLowerCase().includes('car'))).length,
        icon: 'CAR',
        onClick: () => {
          setSelectedDomain('Meetings');
          setSelectedType(null);
          setSelectedLanguage(null);
          setCurrentPage(1);
        },
        isActive: selectedDomain === 'Meetings',
      },
      {
        id: 'disaster',
        label: '재난안전환경',
        sub: 'Safety & Env',
        count: ALL_DATASETS.filter(d => d.domains.includes('Environment') || d.domains.includes('Stock video')).length,
        icon: 'FIRE',
        onClick: () => {
          setSelectedDomain('Environment');
          setSelectedType(null);
          setSelectedLanguage(null);
          setCurrentPage(1);
        },
        isActive: selectedDomain === 'Environment',
      },
      {
        id: 'culture',
        label: '문화관광',
        sub: 'Culinary / Tour',
        count: ALL_DATASETS.filter(d => d.domains.includes('Entertainment') || d.domains.includes('Culinary')).length,
        icon: 'CULTURE',
        onClick: () => {
          setSelectedDomain('Entertainment');
          setSelectedType(null);
          setSelectedLanguage(null);
          setCurrentPage(1);
        },
        isActive: selectedDomain === 'Entertainment',
      }
    ];
  }, [selectedDomain, selectedType, selectedLanguage]);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased pb-20 relative overflow-hidden">
      {/* Absolute background glowing accent circles mimicking the visual layout */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-[#0052fb]/4 rounded-full blur-[140px] pointer-events-none select-none" />
      <div className="absolute top-[50%] right-[-10%] w-[520px] h-[520px] bg-indigo-550/4 rounded-full blur-[160px] pointer-events-none select-none" />
      
      {/* 1. Header Bar with Flitto Branding */}
      <header className="sticky top-0 z-40 bg-white/90 border-b border-slate-200/80 shadow-xs backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Flitto Bold Brand Logo replica with Rounded Geometric Profile resembling the image */}
            <div className="flex items-center gap-2 cursor-pointer select-none" onClick={resetFilters}>
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#0039b5] via-[#0052fb] to-[#38bdf8] flex items-center justify-center text-white font-display font-black text-lg tracking-wide shadow-md shadow-blue-550/25 animate-[pulse_5s_infinite]">
                F
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tighter text-slate-900">
                flitto<span className="text-[#0052fb] font-black">.data</span>
              </span>
            </div>
            
            <div className="hidden md:flex items-center h-5 w-[1px] bg-slate-200 mx-3" />
            
            <span className="hidden md:inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-blue-50 border border-blue-150 text-blue-600">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Marketplace v2.4
            </span>
          </div>
 
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowRequestBriefModal(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0052fb] hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95 text-xs font-bold uppercase tracking-widest text-white transition-all duration-200 shadow-md shadow-blue-500/10 border-none cursor-pointer"
              id="request-custom-brief-btn"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-200 fill-sky-200/20" />
              <span>Request Custom Data</span>
            </button>
          </div>
        </div>
      </header>
 
      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 relative z-10">
        
        {/* Creative Multilingual Cosmos Interactive Hero Section (Direct representation of image concept) */}
        <div className="relative w-full rounded-2xl overflow-hidden mb-8 border border-blue-500/20 bg-gradient-to-tr from-[#002685] via-[#0052fb] to-[#1e40af] shadow-2xl">
          {/* Layered concentric glowing rings and stars mimicking the user's provided logo style */}
          <div className="absolute inset-0 overflow-hidden select-none pointer-events-none">
            {/* Soft concentric circles representing translation layers */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-white/5 bg-radial from-white/3 to-transparent" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-sky-300/10 bg-radial from-sky-300/5 to-transparent animate-[pulse_6s_ease-in-out_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full border border-white/10" />
            
            {/* Glowing neon background spots */}
            <div className="absolute -top-32 -left-32 w-96 h-96 bg-sky-400/10 rounded-full blur-[120px]" />
            <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-400/10 rounded-full blur-[100px]" />
          </div>
 
          <div className="relative px-6 py-12 md:py-16 text-center flex flex-col items-center justify-center max-w-4xl mx-auto z-10">
            {/* Floating Linguistic Node Indicators orbiting around the title (from uploaded image) */}
            <div className="absolute inset-0 max-w-xl mx-auto pointer-events-none">
              {/* English 'A' - matches the light blue font in image */}
              <motion.div 
                className="absolute top-[18%] left-[8%] text-[#38bdf8]/75 text-4.5xl font-display font-medium select-none"
                animate={{ y: [0, -10, 0], scale: [1, 1.05, 1], rotate: [0, 6, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                A
              </motion.div>
              {/* Chinese '文' - neon bright cyan green in image */}
              <motion.div 
                className="absolute bottom-[20%] left-[10%] text-emerald-300/85 text-4xl font-display font-bold select-none"
                animate={{ y: [0, 12, 0], scale: [1, 0.95, 1], rotate: [0, -8, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                文
              </motion.div>
              {/* Korean 'ㅎ' - light blue outline in image */}
              <motion.div 
                className="absolute bottom-[20%] right-[10%] text-[#38bdf8]/75 text-5xl font-display font-medium select-none"
                animate={{ y: [0, -12, 0], scale: [1, 1.08, 1], rotate: [0, 8, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                ㅎ
              </motion.div>
              {/* Japanese 'あ' - matches soft lavender */}
              <motion.div 
                className="absolute top-[20%] right-[12%] text-indigo-200/75 text-3xl font-display font-semibold select-none"
                animate={{ y: [0, 8, 0], scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              >
                あ
              </motion.div>
            </div>
 
            {/* Glowing active database flag */}
            <div className="mb-5 select-none">
              <span className="text-white bg-white/10 text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-white/20 shadow-md">
                ★ MULTILINGUAL DATA HUB FOR GLOBAL AI ★
              </span>
            </div>
 
            {/* Grand displays resembling the central typography of user image */}
            <h1 className="font-display font-extrabold text-5xl md:text-6xl tracking-tight text-white leading-none mb-4">
              flitto<span className="text-sky-300 font-bold">.data</span>
            </h1>
            
            <p className="text-sky-100 font-display text-sm md:text-base font-semibold max-w-xl mx-auto leading-relaxed uppercase tracking-widest">
              Multilingual Data for AI & Translation Platform
            </p>
            
            <p className="text-slate-200 text-xs md:text-sm font-normal max-w-2xl mt-4 leading-relaxed">
              Unlock the highest quality colloquial dialogue datasets, speech models, parallel text corpora, and image-to-text annotation. Powered by <span className="text-white font-bold">10M+ curated contributors</span>.
            </p>
 
            <div className="mt-5 flex items-center justify-center gap-2 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-slate-200 font-mono tracking-wider">Linguistic Datasets strictly aligned with ISO Standards</span>
            </div>
          </div>
        </div>
 
        {/* Banner with workspace high-visibility metrics */}
        <div className="mb-8 grid grid-cols-2 md:grid-cols-4 gap-4 px-6 py-5 rounded-xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
              <Database className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">Total Datasets</p>
              <p className="font-display font-extrabold text-slate-950 text-base">1124 premium</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">Coverage</p>
              <p className="font-display font-extrabold text-slate-950 text-base">82+ Locales</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">Speech Audio</p>
              <p className="font-display font-extrabold text-slate-950 text-base">150k+ Hour</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 border border-rose-100">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">Parallel Corpora</p>
              <p className="font-display font-extrabold text-slate-950 text-base">2.4B Pairs</p>
            </div>
          </div>
        </div>

        {/* 2. Top-level dynamic Tabs (개방데이터 / 데이터패키지) */}
        <div className="flex items-center gap-6 mb-5 select-none font-sans border-b border-slate-200 pb-2.5">
          <button
            onClick={() => { setMainTab('open'); setCurrentPage(1); }}
            className={`relative text-base font-extrabold pb-2.5 px-2 transition-all border-none bg-transparent cursor-pointer ${
              mainTab === 'open' 
                ? 'text-[#0052fb] border-b-2 border-b-[#0052fb]' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            개방데이터
          </button>
          
          <div className="h-4 w-[1px] bg-slate-200" />
          
          <button
            onClick={() => { setMainTab('package'); setCurrentPage(1); }}
            className={`relative text-base font-extrabold pb-2.5 px-2 transition-all border-none bg-transparent cursor-pointer ${
              mainTab === 'package' 
                ? 'text-[#0052fb]' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            데이터패키지
          </button>
        </div>

        {/* 3. AI Hub-Style High-Fidelity Custom Search Bar */}
        <div className="mb-6 font-sans">
          <div className="flex flex-col md:flex-row items-stretch bg-white border-2 border-[#0052fb] rounded-xl overflow-hidden shadow-xs">
            {/* Left side category indicator dropdown trigger mockup */}
            <div className="bg-slate-50 border-r border-slate-200 px-5 py-3.5 flex items-center justify-between gap-2 text-xs font-extrabold text-slate-700 select-none min-w-[120px]">
              <span>전체</span>
              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
            </div>

            {/* Main Text input */}
            <div className="relative flex-1 flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="검색어를 입력해주세요. (e.g. Healthcare, Meetings, KO)"
                className="w-full bg-white pl-4 pr-10 py-3.5 text-slate-800 placeholder-slate-400 text-sm focus:outline-none border-none outline-none font-sans"
              />
              {searchQuery && (
                <button 
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 text-slate-400 hover:text-slate-700 bg-transparent border-none cursor-pointer p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* AI Hub Blue "검색" Button */}
            <button
              type="button"
              onClick={() => {}}
              className="bg-[#0052fb] hover:bg-blue-600 font-extrabold text-sm text-white px-8 py-3.5 flex items-center justify-center gap-2 active:scale-95 transition-all border-none cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4 text-white" />
              <span>검색</span>
            </button>
          </div>
        </div>

        {/* 4. Korean Category board alignment grid matching screenshot 1 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5 mb-8 font-sans">
          {categoriesDef.map((cat) => {
            const isSel = cat.isActive;
            return (
              <button
                key={cat.id}
                onClick={cat.onClick}
                className={`group rounded-xl border p-4 text-center flex flex-col items-center justify-between min-h-[105px] transition-all cursor-pointer ${
                  isSel 
                    ? 'bg-[#0052fb] border-[#0052fb] text-white shadow-xs' 
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Center Icon circle indicator */}
                <div className={`w-9 h-9 rounded-full flex items-center justify-center mb-2 transition-transform group-hover:scale-105 duration-200 ${
                  isSel ? 'bg-white/10' : 'bg-slate-50 border border-slate-100'
                }`}>
                  {getCategoryIcon(cat.icon, isSel)}
                </div>

                {/* Localized label and quantity */}
                <div className="flex flex-col items-center">
                  <span className={`text-[11px] font-extrabold tracking-tight ${isSel ? 'text-white' : 'text-slate-900 group-hover:text-blue-600'}`}>
                    {cat.label}
                  </span>
                  <span className={`text-[10px] font-bold mt-0.5 ${isSel ? 'text-blue-200' : 'text-slate-400 font-sans'}`}>
                    ({cat.count})
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* 3. Double Layout Split (Main Table on Left (9/12), Side Panels on Right (3/12)) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT 75% SECTION: Main Catalog Table View */}
          <div className="lg:col-span-9">
            
            {/* White card container */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
              
              {/* Dropdown Filters Line of AI Hub Catalogue */}
              <div className="px-6 py-4.5 border-b border-slate-200/60 flex flex-wrap items-center justify-between gap-4 bg-slate-50/70 select-none">
                
                <div className="flex flex-wrap items-center gap-2.5">
                  {/* Dataset Type Filter dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === 'type' ? null : 'type')}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 border rounded-lg text-xs font-semibold tracking-wide transition-all ${
                        selectedType 
                          ? 'bg-blue-50 text-blue-750 border-blue-200 font-bold' 
                          : 'bg-white text-slate-700 border-slate-250 hover:bg-slate-50'
                      }`}
                      id="type-dropdown-trigger"
                    >
                      <span>Type: {selectedType ? selectedType.toUpperCase() : 'All'}</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
   
                    <AnimatePresence>
                      {activeDropdown === 'type' && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setActiveDropdown(null)} />
                          <motion.div 
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            className="absolute left-0 mt-1.5 w-52 bg-white rounded-xl border border-slate-200 shadow-xl z-20 py-1"
                          >
                            <button
                              onClick={() => { setSelectedType(null); setCurrentPage(1); setActiveDropdown(null); }}
                              className="w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center justify-between"
                            >
                              <span>All Types</span>
                              {!selectedType && <Check className="w-3.5 h-3.5 text-blue-600" />}
                            </button>
                            {typesList.map((type) => (
                              <button
                                key={type}
                                onClick={() => { setSelectedType(type); setCurrentPage(1); setActiveDropdown(null); }}
                                className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center justify-between capitalize"
                              >
                                <span>{type}</span>
                                {selectedType === type && <Check className="w-3.5 h-3.5 text-blue-600" />}
                              </button>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
   
                  {/* Language Filter dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === 'language' ? null : 'language')}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 border rounded-lg text-xs font-semibold tracking-wide transition-all ${
                        selectedLanguage 
                          ? 'bg-blue-50 text-blue-750 border-blue-200 font-bold' 
                          : 'bg-white text-slate-700 border-slate-250 hover:bg-slate-50'
                      }`}
                      id="language-dropdown-trigger"
                    >
                      <span>Language: {selectedLanguage ? selectedLanguage : 'All'}</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
   
                    <AnimatePresence>
                      {activeDropdown === 'language' && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setActiveDropdown(null)} />
                          <motion.div 
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            className="absolute left-0 mt-1.5 w-52 bg-white rounded-xl border border-slate-200 shadow-xl z-20 py-1"
                          >
                            <button
                              onClick={() => { setSelectedLanguage(null); setCurrentPage(1); setActiveDropdown(null); }}
                              className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center justify-between"
                            >
                              <span>All Languages</span>
                              {!selectedLanguage && <Check className="w-3.5 h-3.5 text-blue-600" />}
                            </button>
                            {languagesList.map((lang) => (
                              <button
                                key={lang}
                                onClick={() => { setSelectedLanguage(lang); setCurrentPage(1); setActiveDropdown(null); }}
                                className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center justify-between"
                              >
                                <span>{lang === 'EN' ? 'English (EN)' : lang === 'KO' ? 'Korean (KO)' : lang === 'ES' ? 'Spanish (ES)' : lang === 'TH' ? 'Thai (TH)' : lang === 'HI' ? 'Hindi (HI)' : lang === 'AR' ? 'Arabic (AR)' : lang}</span>
                                {selectedLanguage === lang && <Check className="w-3.5 h-3.5 text-blue-600" />}
                              </button>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
   
                  {/* Domain Filter dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === 'domain' ? null : 'domain')}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 border rounded-lg text-xs font-semibold tracking-wide transition-all ${
                        selectedDomain 
                          ? 'bg-blue-50 text-blue-750 border-blue-200 font-bold' 
                          : 'bg-white text-slate-700 border-slate-250 hover:bg-slate-50'
                      }`}
                      id="domain-dropdown-trigger"
                    >
                      <span>Domain: {selectedDomain ? selectedDomain : 'All'}</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
   
                    <AnimatePresence>
                      {activeDropdown === 'domain' && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setActiveDropdown(null)} />
                          <motion.div 
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            className="absolute left-0 mt-1.5 w-56 bg-white rounded-xl border border-slate-200 shadow-xl z-20 py-1 max-h-80 overflow-y-auto"
                          >
                            <button
                              onClick={() => { setSelectedDomain(null); setCurrentPage(1); setActiveDropdown(null); }}
                              className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center justify-between"
                            >
                              <span>All Domains</span>
                              {!selectedDomain && <Check className="w-3.5 h-3.5 text-blue-300" />}
                            </button>
                            {domainsList.map((dom) => (
                              <button
                                key={dom}
                                onClick={() => { setSelectedDomain(dom); setCurrentPage(1); setActiveDropdown(null); }}
                                className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center justify-between"
                              >
                                <span>{dom}</span>
                                {selectedDomain === dom && <Check className="w-3.5 h-3.5 text-blue-600" />}
                              </button>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
   
                  {/* Active Filter Clear Button of status */}
                  {(selectedType || selectedLanguage || selectedDomain || searchQuery) && (
                    <button
                      onClick={resetFilters}
                      className="inline-flex items-center gap-1.5 text-xs text-rose-600 hover:text-rose-700 font-bold px-3 py-1.5 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100/60 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Clear Filters</span>
                    </button>
                  )}
                </div>

                {/* Switcher toggle buttons to change layouts - Korean visual concept */}
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200/80">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`px-3 py-1.5 rounded-md flex items-center justify-center gap-1 transition-all border-none cursor-pointer ${
                      viewMode === 'grid' 
                        ? 'bg-[#0052fb] text-white shadow-xs font-extrabold' 
                        : 'text-slate-500 hover:text-slate-800 bg-transparent font-semibold'
                    }`}
                  >
                    <Grid className="w-3.5 h-3.5" />
                    <span className="text-[10.5px]">카드형</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`px-3 py-1.5 rounded-md flex items-center justify-center gap-1 transition-all border-none cursor-pointer ${
                      viewMode === 'list' 
                        ? 'bg-[#0052fb] text-white shadow-xs font-extrabold' 
                        : 'text-slate-500 hover:text-slate-800 bg-transparent font-semibold'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                    <span className="text-[10.5px]">목록형</span>
                  </button>
                </div>

              </div>
 
              {viewMode === 'list' ? (
                <>
                  {/* Table Column headers with correct sorting triggers */}
                  <div className="grid grid-cols-12 px-6 py-4 bg-slate-50/90 font-display text-xs font-semibold text-slate-500 tracking-wider uppercase border-b border-slate-200/80 select-none">
                    <div 
                      className="col-span-6 flex items-center gap-1.5 cursor-pointer hover:text-slate-900 transition-colors"
                      onClick={() => handleSort('title')}
                    >
                      <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-slate-500">Dataset Title</span>
                      <ArrowUpDown className="w-3 h-3 text-blue-600" />
                    </div>
                    <div className="col-span-2 text-left font-sans font-bold text-[10px] uppercase tracking-widest text-slate-500">Domain</div>
                    <div 
                      className="col-span-1 text-center flex items-center justify-center gap-1 cursor-pointer hover:text-slate-900 transition-colors"
                      onClick={() => handleSort('type')}
                    >
                      <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-slate-500">Type</span>
                      <ArrowUpDown className="w-3 h-3 text-blue-600" />
                    </div>
                    <div 
                      className="col-span-1 text-center flex items-center justify-center gap-1 cursor-pointer hover:text-slate-900 transition-colors"
                      onClick={() => handleSort('locale')}
                    >
                      <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-slate-500">Locale</span>
                      <ArrowUpDown className="w-3 h-3 text-blue-600" />
                    </div>
                    <div 
                      className="col-span-2 text-right flex items-center justify-end gap-1 cursor-pointer hover:text-slate-900 transition-colors"
                      onClick={() => handleSort('amount')}
                    >
                      <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-slate-500 text-right">Amount</span>
                      <ArrowUpDown className="w-3 h-3 text-blue-600" />
                    </div>
                  </div>

                  {/* Table Body */}
                  <div className="divide-y divide-slate-100">
                    {paginatedDatasets.length > 0 ? (
                      paginatedDatasets.map((d) => (
                        <div
                          key={d.id}
                          onClick={() => setSelectedDataset(d)}
                          className="group grid grid-cols-12 px-6 py-5 hover:bg-slate-50 border-b border-slate-100 last:border-none transition-all duration-150 cursor-pointer text-slate-600 items-start"
                        >
                          {/* Title & Description */}
                          <div className="col-span-6 pr-4">
                            <h3 className="text-sm font-semibold text-slate-900 tracking-tight group-hover:text-[#0052fb] transition-colors flex items-center gap-1.5 font-sans">
                              {d.title}
                              {d.isNew && (
                                <span className="inline-block text-[9px] font-extrabold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-sm">NEW</span>
                              )}
                              {d.isHot && (
                                <span className="inline-block text-[9px] font-extrabold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded-sm">HOT</span>
                              )}
                            </h3>
                            <p className="text-xs text-slate-500 font-normal line-clamp-2 mt-1 leading-relaxed">
                              {d.description}
                            </p>
                          </div>

                          {/* Domain Tag pills */}
                          <div className="col-span-2 flex flex-wrap gap-1 mt-0.5">
                            {d.domains.map((dom) => (
                              <span
                                key={dom}
                                className={`text-[10px] font-bold tracking-tight px-2.5 py-0.5 rounded-full ${getDomainStyles(dom)}`}
                              >
                                {dom}
                              </span>
                            ))}
                          </div>

                          {/* Icon type */}
                          <div className="col-span-1 flex justify-center items-center pt-1" title={d.type}>
                            <div className="p-1 px-2.5 bg-slate-50 border border-slate-200 rounded-md">
                              {getTypeIcon(d.type)}
                            </div>
                          </div>

                          {/* Locale */}
                          <div className="col-span-1 text-center pt-1.5">
                            <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200/60">
                              {d.locale === 'N/A' || !d.locale ? '—' : d.locale}
                            </span>
                          </div>

                          {/* Amount right-aligned */}
                          <div className="col-span-2 text-right pt-1 text-xs font-mono font-bold text-slate-900">
                            {d.amount}
                          </div>

                        </div>
                      ))
                    ) : (
                      <div className="px-6 py-16 text-center text-slate-500 bg-white">
                        <Filter className="w-10 h-10 text-slate-350 mx-auto mb-3" />
                        <p className="text-sm font-bold text-slate-800">No datasets found matching the filters</p>
                        <p className="text-xs mt-1 text-slate-500">Try to search for something else or clear existing active tags.</p>
                        <button
                          onClick={resetFilters}
                          className="mt-4 inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-bold border border-blue-200 hover:border-blue-300 px-4 py-2 rounded-lg bg-blue-50/50 transition-all cursor-pointer"
                        >
                          Clear All Filter Tags
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                /* GRID CARD VIEWER (High-fidelity Korean AI Hub / Flitto Data Marketplace Theme) */
                <div className="p-6 bg-slate-50/40">
                  {paginatedDatasets.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                      {paginatedDatasets.map((d) => {
                        const iconBg = d.type === 'video' ? 'bg-sky-50 text-sky-600 border border-sky-100'
                                     : d.type === 'audio' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                                     : d.type === 'image' ? 'bg-indigo-50 text-indigo-600 border border-indigo-100'
                                     : d.type === '3D / Multimodal' ? 'bg-purple-50 text-purple-600 border border-purple-100'
                                     : 'bg-amber-50 text-amber-600 border border-amber-100';
                        return (
                          <div
                            key={d.id}
                            onClick={() => setSelectedDataset(d)}
                            className="group bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between hover:border-[#0052fb] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                          >
                            <div>
                              {/* Top row flags with download element */}
                              <div className="flex items-center justify-between mb-4.5">
                                <span className="inline-block text-[9px] font-extrabold tracking-wider text-[#0052fb] bg-[#0052fb]/5 border border-[#0052fb]/10 px-2 py-0.5 rounded">
                                  {d.isNew ? '신규 구축' : d.isHot ? '대표 구축' : '개방'}
                                </span>
                                <div className="flex items-center gap-1 text-[10px] text-slate-500 font-extrabold bg-slate-50 border border-slate-200/80 rounded px-2 py-0.5 leading-none">
                                  <Download className="w-3 h-3 text-[#0052fb]" />
                                  <span>다운로드</span>
                                </div>
                              </div>

                              {/* Domain Tag pills & Icon layout */}
                              <div className="flex items-start gap-3.5 mb-3.5">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
                                  {getTypeIcon(d.type)}
                                </div>
                                <div className="min-w-0 flex-1">
                                  {/* Domain Tags */}
                                  <div className="flex flex-wrap gap-1 mb-1.5">
                                    {d.domains.map((dom) => (
                                      <span key={dom} className={`text-[9px] font-extrabold tracking-tight px-2 py-0.5 rounded-full ${getDomainStyles(dom)}`}>
                                        {dom}
                                      </span>
                                    ))}
                                  </div>
                                  
                                  {/* Dataset Title */}
                                  <h3 className="text-xs sm:text-sm font-extrabold text-[#111] tracking-tight group-hover:text-[#0052fb] transition-colors font-sans truncate pr-0.5">
                                    {d.title}
                                  </h3>
                                </div>
                              </div>

                              {/* Brief snippet */}
                              <p className="text-xs text-slate-500 font-medium leading-relaxed line-clamp-2 mb-4">
                                {d.description}
                              </p>
                            </div>

                            {/* bottom metadata bar */}
                            <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 pt-3 border-t border-slate-100 font-sans">
                              <span>구축 언어: {d.locale === 'N/A' || !d.locale ? '한국어(KO)' : d.locale}</span>
                              <span className="text-slate-900 font-extrabold font-mono text-xs">{d.amount}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="px-6 py-16 text-center text-slate-500 bg-white rounded-xl">
                      <Filter className="w-10 h-10 text-slate-350 mx-auto mb-3" />
                      <p className="text-sm font-bold text-[#111]">검색 조건에 맞는 데이터가 없습니다</p>
                      <p className="text-xs mt-1 text-slate-400">다른 키워드를 검색하거나 필터를 초기화해 주세요.</p>
                      <button
                        onClick={resetFilters}
                        className="mt-4 inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-bold border border-blue-200 hover:border-blue-300 px-4 py-2 rounded-lg bg-blue-50/50 transition-all cursor-pointer"
                      >
                        필터 전체 해제
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* 4. Pagination Bar matches the BOTTOM details of reference */}
              <div className="px-6 py-5.5 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/70 select-none">
                
                {/* Information display */}
                <div className="text-xs text-slate-500 font-semibold font-sans">
                  Showing <span className="text-slate-900 font-extrabold">{currentPage * itemsPerPage - itemsPerPage + (sortedDatasets.length > 0 ? 1 : 0)}</span> to{' '}
                  <span className="text-slate-900 font-extrabold">
                    {Math.min(currentPage * itemsPerPage, sortedDatasets.length)}
                  </span>{' '}
                  of <span className="text-slate-900 font-extrabold">{sortedDatasets.length}</span> datasets{' '}
                  <span className="text-slate-250">|</span> <span className="text-[11px] text-slate-400 font-bold">1124 catalogue scale</span>
                </div>

                {/* Main Page controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                    className="p-1.5 border border-slate-200 rounded-lg text-slate-600 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-transparent transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setCurrentPage(1)}
                    className={`min-w-8 h-8 flex items-center justify-center rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                      currentPage === 1 ? 'bg-[#0052fb] text-white shadow-xs' : 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    1
                  </button>

                  {totalPages > 1 && (
                    <button
                      onClick={() => setCurrentPage(2)}
                      className={`min-w-8 h-8 flex items-center justify-center rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                        currentPage === 2 ? 'bg-[#0052fb] text-white shadow-xs' : 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      2
                    </button>
                  )}

                  {currentPage > 3 && (
                    <span className="text-xs text-slate-400 px-1">...</span>
                  )}

                  {currentPage > 2 && currentPage < totalPages && (
                    <button
                      className="min-w-8 h-8 flex items-center justify-center rounded-lg text-xs font-extrabold bg-[#0052fb] text-white shadow-xs cursor-pointer"
                    >
                      {currentPage}
                    </button>
                  )}

                  {totalPages > 3 && currentPage < totalPages - 1 && (
                    <span className="text-xs text-slate-400 px-1">...</span>
                  )}

                  {totalPages > 2 && (
                    <button
                      onClick={() => setCurrentPage(totalPages)}
                      className={`min-w-8 h-8 flex items-center justify-center rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                        currentPage === totalPages ? 'bg-[#0052fb] text-white shadow-xs' : 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      {totalPages}
                    </button>
                  )}

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                    className="p-1.5 border border-slate-200 rounded-lg text-slate-600 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-transparent transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Items per page control */}
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-450 font-bold">Datasets per page</span>
                  <div className="relative">
                    <select
                      value={itemsPerPage}
                      onChange={(e) => {
                        setItemsPerPage(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="bg-white border border-slate-250 text-slate-705 rounded-lg py-1 px-3.5 pr-8 text-xs font-extrabold appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value={5}>5</option>
                      <option value={10}>10</option>
                      <option value={15}>15</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-2 text-slate-400 pointer-events-none" />
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* RIGHT 25% SECTION: Widgets matching New & Hot lists */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* New Datasets segment with Star Icon */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-xs p-5 select-none">
              <h2 className="text-sm font-extrabold font-sans tracking-wide text-slate-950 flex items-center gap-2 mb-4">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500/10" />
                <span>New datasets</span>
              </h2>

              <div className="space-y-4">
                {newDatasets.map((d) => (
                  <div
                    key={d.id}
                    onClick={() => setSelectedDataset(d)}
                    className="group border-b border-slate-100 last:border-none pb-4 last:pb-0 hover:bg-slate-50 p-2.5 rounded-xl cursor-pointer transition-colors"
                  >
                    <div className="flex justify-between items-start gap-1">
                      <h4 className="text-xs font-bold text-slate-800 leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
                        {d.title}
                      </h4>
                      <div className="p-1 bg-slate-50 border border-slate-200 rounded-md shrink-0">
                        {getTypeIcon(d.type)}
                      </div>
                    </div>
                    <div className="flex mt-2">
                      <span className="text-[10px] font-bold tracking-tight px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 uppercase">
                        {d.domains[0]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hot Datasets segment with Flame Icon */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-xs p-5 select-none">
              <h2 className="text-sm font-extrabold font-sans tracking-wide text-slate-950 flex items-center gap-2 mb-4">
                <Flame className="w-4 h-4 text-rose-500 fill-rose-500/15" />
                <span>Hot datasets</span>
              </h2>

              <div className="space-y-4">
                {hotDatasets.map((d) => (
                  <div
                    key={d.id}
                    onClick={() => setSelectedDataset(d)}
                    className="group border-b border-slate-100 last:border-none pb-4 last:pb-0 hover:bg-slate-50 p-2.5 rounded-xl cursor-pointer transition-colors"
                  >
                    <div className="flex justify-between items-start gap-1">
                      <h4 className="text-xs font-bold text-slate-800 leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
                        {d.title}
                      </h4>
                      <div className="p-1 bg-slate-50 border border-slate-200 rounded-md shrink-0">
                        {getTypeIcon(d.type)}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {d.domains.map((dom) => (
                        <span
                          key={dom}
                          className={`text-[9px] font-bold px-2 py-0.5 rounded-md uppercase border ${getDomainStyles(dom)}`}
                        >
                          {dom}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Flitto Sales Advice Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0039b5] via-[#0052fb] to-[#1d4ed8] border border-blue-500/15 text-white relative overflow-hidden shadow-md shadow-blue-500/15">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-200/15 rounded-full blur-2xl pointer-events-none animate-pulse" />
              <Star className="w-8 h-8 text-sky-200 mb-3 animate-[spin_8s_linear_infinite]" />
              <h3 className="text-sm font-extrabold font-sans tracking-tight text-white mb-1.5">Enterprise Service Level</h3>
              <p className="text-[11px] text-blue-50 leading-relaxed mb-4 font-sans">
                Need HIPAA compliance, specialized formats, custom validation matrices, or large-capacity localization contributors? Contact Flitto Enterprise.
              </p>
              <button
                onClick={() => setShowRequestBriefModal(true)}
                className="w-full text-center py-2 bg-white hover:bg-slate-50 text-blue-700 rounded-lg text-xs font-bold tracking-wide active:scale-95 transition-all shadow-xs cursor-pointer border-none"
              >
                Inquire Special Datasets
              </button>
            </div>

          </div>

        </div>

      </main>

      {/* 5. INTERACTIVE SIDE SHEET DRAWERS / MODALS (Framer Motion Enhanced) */}
      <AnimatePresence>
        {selectedDataset && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => { setSelectedDataset(null); setInquirySuccess(false); }}
              className="fixed inset-0 bg-slate-950 z-50 cursor-zoom-out"
            />

            {/* Side-over Drawer Pane */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-xl bg-white shadow-2xl border-l border-slate-200 z-50 flex flex-col pointer-events-auto text-slate-800"
            >
              {/* Drawer Header */}
              <div className="px-6 py-5 border-b border-slate-200/60 flex items-center justify-between bg-slate-50/85 select-none text-slate-900">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-slate-100 border border-slate-200 rounded-lg text-blue-600">
                    {getTypeIcon(selectedDataset.type)}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-150 uppercase">
                      {selectedDataset.type} dataset
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => { setSelectedDataset(null); setInquirySuccess(false); }}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 transition-all focus:outline-none cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Body content (scrolls if overflow) */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                
                {/* Brand title and overview */}
                <div>
                  <h2 className="text-xl font-extrabold font-sans text-slate-900 tracking-tight text-balance">
                    {selectedDataset.title}
                  </h2>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {selectedDataset.description}
                  </p>
                </div>

                {/* Specification Table */}
                <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50/50 divide-y divide-slate-150 text-xs">
                  <div className="grid grid-cols-12 p-3">
                    <div className="col-span-4 font-bold text-slate-455">Total volume</div>
                    <div className="col-span-8 font-bold text-slate-900 font-mono">{selectedDataset.totalRecords || selectedDataset.amount}</div>
                  </div>
                  <div className="grid grid-cols-12 p-3">
                    <div className="col-span-4 font-bold text-slate-455">Locale Coverage</div>
                    <div className="col-span-8 font-bold text-slate-900">
                      {selectedDataset.locale !== 'N/A' ? (
                        <span className="inline-block bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md font-mono text-xs text-slate-700">{selectedDataset.locale}</span>
                      ) : (
                        <span className="text-slate-550 font-bold">Global / Universal domain</span>
                      )}
                    </div>
                  </div>
                  {selectedDataset.languages && (
                    <div className="grid grid-cols-12 p-3">
                      <div className="col-span-4 font-bold text-slate-455">Languages list</div>
                      <div className="col-span-8 font-semibold text-slate-700">{selectedDataset.languages.join(', ')}</div>
                    </div>
                  )}
                  <div className="grid grid-cols-12 p-3">
                    <div className="col-span-4 font-bold text-slate-455">File structure</div>
                    <div className="col-span-8 font-bold text-slate-900 font-mono">{selectedDataset.fileFormat || 'Native Raw Archive'}</div>
                  </div>
                  <div className="grid grid-cols-12 p-3">
                    <div className="col-span-4 font-bold text-slate-455">Core Subject Tag</div>
                    <div className="col-span-8 flex flex-wrap gap-1">
                      {selectedDataset.domains.map((dom) => (
                        <span
                          key={dom}
                          className={`text-[9px] font-bold px-2.5 py-0.5 rounded-md ${getDomainStyles(dom)}`}
                        >
                          {dom}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* High Fidelity Sample Viewer inside slide pane */}
                {selectedDataset.sampleData && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5 font-sans">
                        <Database className="w-3.5 h-3.5 text-blue-600" />
                        <span>Interactive Samples Preview ({selectedDataset.sampleData.length})</span>
                      </h4>
                      <span className="text-[10px] text-slate-400">Anonymized subset</span>
                    </div>

                    <div className="space-y-3">
                      {selectedDataset.sampleData.map((sample, sIdx) => (
                        <div key={sIdx} className="relative group bg-slate-50 text-slate-750 p-3.5 rounded-xl text-[11px] font-mono leading-relaxed overflow-x-auto shadow-xs border border-slate-200">
                          <button
                            onClick={() => handleCopySample(sample, sIdx)}
                            className="absolute top-2.5 right-2.5 p-1 rounded-md bg-slate-200/50 hover:bg-slate-200/80 text-slate-600 transition-all opacity-80 hover:opacity-100 cursor-pointer"
                            title="Copy element"
                          >
                            {copiedIndex === sIdx ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <pre className="pr-8 whitespace-pre-wrap word-break text-slate-700">{sample}</pre>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sample Download Trigger */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-600">
                      <Download className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-950">Need immediate validation?</p>
                      <p className="text-[10px] text-slate-450">Download CSV format with full metadata</p>
                    </div>
                  </div>
                  <a
                    href="data:text/plain;charset=utf-8,ID,TITLE,DESCRIPTION,DOMAINS,TYPE,LOCALE,AMOUNT%0A1,SampleData,FlittoMarketplaceSampleData,Healthcare,text,EN,1M"
                    download={`flitto_sample_id_${selectedDataset.id}.csv`}
                    className="px-3 py-1.5 rounded-lg bg-[#0052fb] hover:bg-blue-600 text-white text-[10px] font-bold shadow-xs active:scale-95 transition-all text-center cursor-pointer border-none"
                  >
                    CSV Sample
                  </a>
                </div>

                {/* Inquiry Form matching Flitto Sales */}
                <div className="rounded-xl border border-slate-250/70 p-5 bg-slate-50/60 space-y-4 shadow-inner">
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5 font-sans">
                      <Mail className="w-3.5 h-3.5 text-blue-600" />
                      <span>Request pricing / custom subset</span>
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">Contact Flitto sales regarding this dataset.</p>
                  </div>

                  {inquirySuccess ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center text-emerald-705 text-xs"
                    >
                      <Check className="w-6 h-6 text-emerald-600 mx-auto mb-1.5" />
                      <p className="font-extrabold text-emerald-950">Inquiry logged successfully!</p>
                      <p className="text-[10px] text-emerald-700 mt-0.5 font-medium">Flitto team will send pricing proposal to your email within 1 hour fly.</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSendInquiry} className="space-y-3 text-xs">
                      <div>
                        <label className="block text-slate-650 font-bold mb-1">Business Name / Reporter</label>
                        <input
                          type="text"
                          required
                          value={inquiryName}
                          onChange={(e) => setInquiryName(e.target.value)}
                          placeholder="Google AI Research Group"
                          className="w-full bg-white border border-slate-250 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 placeholder-slate-400"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-650 font-bold mb-1">Corporate Email Address</label>
                        <input
                          type="email"
                          required
                          value={inquiryEmail}
                          onChange={(e) => setInquiryEmail(e.target.value)}
                          placeholder="ai-engineer@google.com"
                          className="w-full bg-white border border-slate-250 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 placeholder-slate-400"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-655 font-bold mb-1">Description of intended AI Training</label>
                        <textarea
                          value={inquiryNotes}
                          onChange={(e) => setInquiryNotes(e.target.value)}
                          placeholder="We intent to fine-tune our voice synthesis decoder for multilingual dialogs."
                          className="w-full bg-white border border-slate-250 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 placeholder-slate-400 h-16 resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full text-center py-2 rounded-lg bg-[#0052fb] hover:bg-blue-600 text-white font-extrabold tracking-wide active:scale-95 transition-all shadow-md shadow-blue-500/10 cursor-pointer border-none"
                      >
                        Send Instant Inquiry
                      </button>
                    </form>
                  )}
                </div>

              </div>

              {/* Drawer Footer controls */}
              <div className="border-t border-slate-200/60 p-4 bg-slate-50/50 flex gap-2">
                <button
                  onClick={() => { setSelectedDataset(null); setInquirySuccess(false); }}
                  className="flex-1 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 active:scale-95 transition-all cursor-pointer text-center"
                >
                  Close Specification
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 6. MODAL SYSTEM FOR CUSTOM BRIEFS REQUESTS */}
      <AnimatePresence>
        {showRequestBriefModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRequestBriefModal(false)}
              className="fixed inset-0 bg-slate-950 z-50 cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 md:max-w-md md:mx-auto bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="px-6 py-4.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-slate-900">
                <h3 className="font-sans font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-blue-600 fill-blue-500/10 animate-[pulse_1.5s_infinite]" />
                  <span>Request Custom Dataset Collection</span>
                </h3>
                <button
                  onClick={() => setShowRequestBriefModal(false)}
                  className="p-1 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-slate-800 cursor-pointer border-none"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto text-xs space-y-4">
                <p className="text-slate-500 leading-relaxed mb-1 font-medium font-sans">
                  If the 1124 pre-assembled catalogs do not match your exact localized specification, request a clean collection. Flitto operates crowd linguistic collection nodes globally.
                </p>

                {briefSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 rounded-xl bg-blue-50 text-center border border-blue-200 text-blue-605"
                  >
                    <Check className="w-10 h-10 text-blue-600 mx-auto mb-3" />
                    <p className="font-extrabold text-slate-950 text-sm">Brief submitted to Flitto specialists!</p>
                    <p className="text-[11px] text-slate-600 mt-1 leading-relaxed font-semibold">We will prepare custom cost outline, project timeline scope, and sample deliverables review pipeline options.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSendBrief} className="space-y-3.5">
                    <div>
                      <label className="block text-slate-650 font-bold mb-1">Target Language / Locales Required</label>
                      <input
                        type="text"
                        required
                        value={briefTargetLanguage}
                        onChange={(e) => setBriefTargetLanguage(e.target.value)}
                        placeholder="e.g. Arabic Dialect (Egypt), Vietnamese (Saigon Accent)"
                        className="w-full bg-white border border-slate-250 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 placeholder-slate-400 font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-655 font-bold mb-1">Desired Domain / Topic context</label>
                      <input
                        type="text"
                        required
                        value={briefDomain}
                        onChange={(e) => setBriefDomain(e.target.value)}
                        placeholder="e.g. Healthcare insurance chatbot logs, e-Car dialog commands"
                        className="w-full bg-white border border-slate-250 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 placeholder-slate-400"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-655 font-bold mb-1">Additional constraints / recording briefs</label>
                      <textarea
                        required
                        value={briefNotes}
                        onChange={(e) => setBriefNotes(e.target.value)}
                        placeholder="Must specify gender balance, native age distributions or acoustic parameters requested."
                        className="w-full bg-white border border-slate-250 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 placeholder-slate-400 h-20 resize-none font-sans"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full text-center py-2.5 rounded-lg bg-[#0052fb] hover:bg-blue-600 text-white font-extrabold tracking-wide transition-all shadow-md active:scale-98 cursor-pointer text-xs mt-2 border-none"
                    >
                      Submit Collection Brief
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

