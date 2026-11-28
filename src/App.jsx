import React, { useState, useEffect } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  GraduationCap,
  User,
  Code,
  ExternalLink,
  ChevronRight,
  MonitorPlay,
  ShieldCheck,
  Zap,
  Menu,
  X,
  FileDown,
  BookOpen,
  Trophy,
  MapPin,
  Calendar
} from 'lucide-react';

const NavItem = ({ label, href, active, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider transition-all duration-200 ${
      active
        ? 'bg-blue-50 text-blue-600 shadow-sm'
        : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
    }`}
  >
    {label}
  </a>
);

const Section = ({ id, title, children, className = "" }) => (
  <section id={id} className={`py-20 px-6 max-w-5xl mx-auto scroll-mt-20 ${className}`}>
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-gray-900 tracking-tight">{title}</h2>
      <div className="w-12 h-1 bg-blue-600 mt-3 rounded-full"></div>
    </div>
    {children}
  </section>
);

const ProjectCard = ({ title, date, org, description, links }) => (
  <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
    <div className="flex justify-between items-start mb-6">
      <div className="flex-1 pr-4">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
        <div className="flex flex-wrap items-center gap-2">
           <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded font-mono">{org}</span>
           <span className="text-gray-400 text-xs font-mono">{date}</span>
        </div>
      </div>
      <div className="flex gap-2">
        {links?.map((link, i) => (
          <a
            key={i}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all"
            title={link.label}
            aria-label={`${title}, ${link.label}`}
          >
            {link.icon === "code" ? <Code size={18} /> : link.icon === "play" ? <MonitorPlay size={18} /> : link.icon === "x" ? <XLogo size={18} /> : <ExternalLink size={18} />}
          </a>
        ))}
      </div>
    </div>
    <ul className="space-y-3 text-gray-600 text-sm leading-relaxed flex-grow">
      {description.map((item, i) => (
        <li key={i} className="flex gap-2">
          <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-blue-400"></span>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const PubCard = ({ pub }) => (
  <div className={`group relative p-8 bg-white rounded-3xl border border-gray-100 ${pub.classes.border} shadow-sm hover:shadow-xl transition-all duration-300`}>
    <div className="flex flex-col md:flex-row gap-6">
      <div className={`shrink-0 flex items-center justify-center w-16 h-16 rounded-2xl ${pub.classes.bg} ${pub.classes.text} font-black text-xl`}>
        {pub.year}
      </div>
      <div className="flex-1">
        <span className={`px-2 py-1 ${pub.classes.badge} text-[10px] font-bold uppercase rounded tracking-widest mb-2 inline-block font-mono`}>{pub.venue}</span>
        <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{pub.title}</h4>
        <p className="text-gray-500 text-sm mb-4">{pub.authors.split('Chidaksh Ravuru').map((part, i, arr) => (
          <React.Fragment key={i}>
            {part}
            {i < arr.length - 1 && <span className="text-gray-900 font-bold">Chidaksh Ravuru</span>}
          </React.Fragment>
        ))}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {pub.link && (
            <a href={pub.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm hover:gap-3 transition-all">
              Read Paper <ChevronRight size={16} />
            </a>
          )}
          {pub.poster && (
            <a href={pub.poster} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm hover:gap-3 transition-all">
              View Poster <ChevronRight size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  </div>
);

const conferencePubs = [
  {
    year: '2026',
    venue: 'COLM 2026',
    title: 'UNMASK: Discovering and Causally Verifying Spurious Shortcuts in Text Classifiers',
    authors: 'Chidaksh Ravuru, Shashank Srivastava',
    link: 'https://arxiv.org/abs/2608.09209',
    poster: '/UNMASK_COLM2026_poster.pdf',
    classes: { bg: 'bg-orange-50', text: 'text-orange-600', badge: 'bg-orange-100 text-orange-700', border: 'hover:border-orange-200' }
  },
  {
    year: '2025',
    venue: 'Preprint',
    title: 'Behavioral Coherence: A Method for Sensitive-Domain LLM Evaluation',
    authors: 'Anika Sharma, Malavika Mampally, Chidaksh Ravuru, Kandyce Brennan, Neil Gaikwad',
    link: 'https://arxiv.org/pdf/2512.13142',
    classes: { bg: 'bg-blue-50', text: 'text-blue-600', badge: 'bg-blue-100 text-blue-700', border: 'hover:border-blue-200' }
  },
  {
    year: '2024',
    venue: 'KDD',
    title: 'Agentic Retrieval-Augmented Generation for Time Series Analysis',
    authors: 'Chidaksh Ravuru, Sagar Srinivas Sakhinana, Venkataramana Runkana',
    link: 'https://arxiv.org/pdf/2408.14484',
    classes: { bg: 'bg-indigo-50', text: 'text-indigo-600', badge: 'bg-indigo-100 text-indigo-700', border: 'hover:border-indigo-200' }
  },
  {
    year: '2023',
    venue: 'Preprint',
    title: 'RESTORE: Graph Embedding Assessment Through Reconstruction',
    authors: 'Hong Yung Yip, Chidaksh Ravuru, Neelabha Banerjee, Shashwat Jha, Amit Sheth, Aman Chadha, Amitava Das',
    link: 'https://arxiv.org/pdf/2308.14659',
    classes: { bg: 'bg-purple-50', text: 'text-purple-600', badge: 'bg-purple-100 text-purple-700', border: 'hover:border-purple-200' }
  }
];

const workshopPubs = [
  {
    year: '2024',
    venue: 'ICML Workshop',
    title: 'Parameter-Efficient Quantized Mixture-of-Experts Meets Vision-Language Instruction Tuning',
    authors: 'Sagar Srinivas Sakhinana, Chidaksh Ravuru, Geethan Sannidhi, Venkataramana Runkana',
    link: 'https://arxiv.org/pdf/2408.15305',
    classes: { bg: 'bg-teal-50', text: 'text-teal-600', badge: 'bg-teal-100 text-teal-700', border: 'hover:border-teal-200' }
  },
  {
    year: '2024',
    venue: 'AAAI DAI Workshop',
    title: 'Reprogramming Foundational LLMs for Enterprise Adoption for Spatio-Temporal Forecasting Applications',
    authors: 'Sagar Srinivas Sakhinana, Chidaksh Ravuru, Geethan Sannidhi, Venkataramana Runkana',
    link: 'https://arxiv.org/pdf/2408.14387',
    classes: { bg: 'bg-teal-50', text: 'text-teal-600', badge: 'bg-teal-100 text-teal-700', border: 'hover:border-teal-200' }
  },
  {
    year: '2024',
    venue: 'ICML Workshop',
    title: 'Foundational Model for Electron Micrograph Analysis: Instruction-Tuning Small-Scale Language-and-Vision Assistant for Enterprise Adoption',
    authors: 'Sagar Srinivas Sakhinana, Chidaksh Ravuru, Geethan Sannidhi, Venkataramana Runkana',
    link: 'https://arxiv.org/abs/2408.13248',
    classes: { bg: 'bg-teal-50', text: 'text-teal-600', badge: 'bg-teal-100 text-teal-700', border: 'hover:border-teal-200' }
  }
];

// Newest first.
const newsItems = [
  {
    date: 'Nov 2026',
    text: 'Our team won 1st place in the Evals track at the Vals AI hackathon with WeightLiftingBench, which tests whether LLMs can write neural network weights directly. I built the track where a model writes every weight of a CIFAR-10 network.',
    link: { label: 'Read the blog post', url: 'https://uditrana.github.io/blog/weightliftingbench/' },
    extraLink: { label: 'See the X thread', url: 'https://x.com/chidaksh_r/status/2124037987407171785' }
  },
  {
    date: 'Nov 2026',
    text: 'Built a robot-arm task that Claude Code with Opus 5.5 failed in all three runs, while an oracle limited to the agent\'s own observations passed 20 of 20.',
    link: { label: 'See the run report', url: 'https://github.com/chidaksh/benchmarking' }
  },
  {
    date: 'Oct 2026',
    text: 'Finished the EleutherAI SOAR fellowship. Our pod found that about 1% of the proposed hierarchy edges in a released Gemma-2-2B Matryoshka SAE survive every check.'
  },
  {
    date: 'Oct 2026',
    text: 'Released a study on reducing deception in Qwen3.5-9B. A searched developer prompt cut the MASK lie rate by 35.2 points, at costs the capability benchmarks missed.',
    link: { label: 'Read the writeup', url: 'https://github.com/chidaksh/reducing-deception/blob/main/paper/writeup.pdf' }
  },
  {
    date: 'Oct 2026',
    text: 'Presented UNMASK as a poster at COLM 2026 in San Francisco.',
    link: { label: 'View the poster', url: '/UNMASK_COLM2026_poster.pdf' }
  },
  {
    date: 'Sep 2026',
    text: 'Posted the retitled Behavioral Coherence preprint, a method for evaluating LLMs in sensitive domains.',
    link: { label: 'Read the preprint', url: 'https://arxiv.org/abs/2512.13142' }
  },
  {
    date: 'Aug 2026',
    text: 'The UNMASK camera-ready is on arXiv.',
    link: { label: 'Read the paper', url: 'https://arxiv.org/abs/2608.09209' }
  },
  { date: 'Jul 2026', text:'UNMASK was accepted at COLM 2026, on discovering and causally verifying spurious shortcuts in text classifiers.' },
  { date: 'Jun 2026', text: 'Joined Excipy LLC as an AI Research Engineer, building an LLM pharma-analysis pipeline that grounds each number in a cited source.' },
  { date: 'Jun 2026', text: 'Selected as an EleutherAI SOAR Fellow, working on hierarchy diagnostics for sparse autoencoders.' },
  { date: 'May 2026', text: 'Finished my MS in Computer Science at UNC Chapel Hill, advised by Prof. Shashank Srivastava.' },
  { date: 'May 2026', text: 'Completed the BlueDot Impact AI Safety Technical and Frontier AI Governance courses.' }
];

// lucide's `X` is the close glyph (used by the mobile menu), and the library
// ships no X brand mark, so the logo is drawn here with the same `size` prop.
const XLogo = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socialLinks = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/chidaksh/', Icon: Linkedin },
  { label: 'X', url: 'https://x.com/chidaksh_r', Icon: XLogo },
  { label: 'GitHub', url: 'https://github.com/chidaksh', Icon: Github },
  { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=kxuIl3wAAAAJ&hl=en', Icon: GraduationCap }
];

const App = () => {
  const [activeTab, setActiveTab] = useState('about');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sections = ['about', 'news', 'experience', 'research', 'projects', 'teaching', 'skills', 'contact'];
    const ACTIVATION_LINE = 140;

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // The final section is usually shorter than the viewport, so the page runs
      // out of scroll before its top can reach the activation line. Pin it at the
      // bottom, otherwise the previously active tab stays lit on tall windows.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActiveTab(sections[sections.length - 1]);
        return;
      }

      // Active section is the last one whose top has crossed the line.
      let current = sections[0];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= ACTIVATION_LINE) current = id;
      }
      setActiveTab(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'News', href: '#news', id: 'news' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Research', href: '#research', id: 'research' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Teaching', href: '#teaching', id: 'teaching' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-lg border-b border-gray-100 py-3' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-5xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold transform group-hover:rotate-12 transition-transform">
              C
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">
              Chidaksh <span className="text-blue-600">Ravuru</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1 bg-gray-100/50 p-1 rounded-xl">
            {navItems.map(item => (
              <NavItem key={item.id} label={item.label} href={item.href} active={activeTab === item.id} onClick={() => setActiveTab(item.id)} />
            ))}
          </div>

          <button
            className="md:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100 px-6 py-4 flex flex-col gap-1">
            {navItems.map(item => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                className={`px-4 py-3 rounded-lg font-mono text-xs uppercase tracking-wider transition-all ${
                  activeTab === item.id ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header id="about" className="relative pt-40 pb-24 overflow-hidden dot-grid">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

        <div className="relative max-w-5xl mx-auto px-6 grid md:grid-cols-5 gap-16 items-center">
          <div className="md:col-span-3 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-full text-xs font-mono uppercase tracking-wider mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Open to Research & Industry Roles
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-8 leading-tight">
              Advancing <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Reliable & Aligned</span> AI
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl">
              I'm an AI engineer and researcher working on <strong className="text-gray-900">AI safety and evaluation</strong>. I test whether the signals that certify a model, from benchmark scores and judge ratings to interpretability metrics, measure what they claim. In <strong className="text-gray-900">UNMASK</strong> (COLM 2026) I causally verify which shortcuts a classifier relies on. As an <strong className="text-gray-900">EleutherAI SOAR</strong> fellow I audited the metrics used to claim hierarchy in sparse autoencoders. Now I'm building <strong className="text-gray-900">RL environments</strong> to compare what fine-tuning, on-policy distillation and GRPO each add. I finished my MS in Computer Science at UNC Chapel Hill, advised by <strong className="text-gray-900">Prof. Shashank Srivastava</strong>, and my work has appeared at COLM and KDD.
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <a href="mailto:chidakshravuru@gmail.com" className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all shadow-xl shadow-gray-200 flex items-center gap-3">
                <Mail size={20} /> Let's Connect
              </a>
              <a href="/Chidaksh_Ravuru_CV.pdf" target="_blank" rel="noopener noreferrer" className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-all shadow-xl shadow-gray-200 flex items-center gap-3 border border-gray-200">
                <FileDown size={20} /> Resume / CV
              </a>
              <div className="flex gap-2">
                {socialLinks.map(social => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="p-4 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all border border-gray-100"
                  >
                    <social.Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="md:col-span-2 hidden md:block">
            <div className="relative aspect-[4/5] bg-gray-50 rounded-[2rem] overflow-hidden border-8 border-white shadow-2xl">
              <img src="/profile.webp" alt="Chidaksh Ravuru" width="800" height="1067" loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </header>

      {/* News */}
      <Section id="news" title="News">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm divide-y divide-gray-100">
          {newsItems.map((item, i) => (
            <div key={i} className="flex flex-col sm:flex-row gap-1 sm:gap-8 p-6">
              <span className="shrink-0 sm:w-28 font-mono text-xs font-black uppercase tracking-widest text-blue-600 sm:pt-1">
                {item.date}
              </span>
              <p className="text-gray-600 leading-relaxed">
                {item.text}
                {item.link && (
                  <>
                    {' '}
                    <a href={item.link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-600 font-bold hover:gap-2 transition-all whitespace-nowrap">
                      {item.link.label} <ChevronRight size={14} />
                    </a>
                  </>
                )}
                {item.extraLink && (
                  <>
                    {' '}
                    <a href={item.extraLink.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-600 font-bold hover:gap-2 transition-all whitespace-nowrap">
                      {item.extraLink.label} <ChevronRight size={14} />
                    </a>
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Experience Section */}
      <Section id="experience" title="Professional Experience" className="bg-gray-50/50 rounded-[4rem]">
        <div className="space-y-12">
          {[
            {
              date: 'Jun 2026 - Present',
              role: 'AI Research Engineer',
              company: 'Excipy LLC, Remote',
              points: [
                'Built a platform that turns one drug name into a sourced market-entry report in about two minutes for under 65 cents. It draws on more than 15 public US, Canadian, EU and UK data sources and answers repeat searches from S3 with zero model calls.',
                'Audited a hand-typed pharmacogenomic evidence table against live PharmGKB and found 6 of 17 rows claiming grades the source did not support. Rebuilt it as a genetics table of 16,246 sourced rows across 947 drugs, and assembled a 476,457-record reference database of drugs, companies and licences that a person approves before release.',
                "Found that the inherited benchmark's deliberately bad control ranked first, then gated every change on a hand-labelled acceptance set and started a two-annotator human benchmark for the LLM judge."
              ]
            },
            {
              date: 'Jul 2026 - Oct 2026',
              role: 'Research Fellow',
              company: 'EleutherAI SOAR, advised by Gonçalo Paulo',
              link: { label: 'Project', url: 'https://github.com/soar-eleuther-i6-hierarchy/soar-eleuther-i6-hierarchy' },
              points: [
                'Our pod audited whether hierarchical SAEs (Matryoshka SAEs, Temporal SAEs, Priors in Time) recover parent-child feature structure, using a metric battery and testbeds with known ground truth: planted synthetic dictionaries, trained toys and PCFG corpora. I built the synthetic-dictionary testbeds.',
                'In the released Gemma-2-2B Matryoshka SAE at layer 12, only 16 of 1,473 proposed hierarchy edges (about 1%) survived every check. The standard containment test mostly measures firing rate, so a latent active on 85% of tokens "contains" 85% of any independent latent.'
              ]
            },
            {
              date: 'Aug 2024 - May 2026',
              role: 'Graduate Research Assistant',
              company: 'UNC Chapel Hill, advised by Prof. Shashank Srivastava',
              points: [
                'Built UNMASK, an annotation-free pipeline that finds which shortcuts a text classifier uses. An LLM proposes candidate features as executable boolean expressions, a held-out re-test with FDR control filters them, and counterfactual edits test whether removing each one shifts the prediction. On MNLI it recovered the known lexical-overlap and negation biases, confirming 9 of 10 features on BERT and 6 on RoBERTa.',
                "Used as annotation-free groups, those features let PoE reweighting raise BERT's HANS accuracy by 12.58 pp (3-seed mean) with MNLI-matched within 1.2 pp, and let DFR match hand-labelled worst-group accuracy on CivilComments-WILDS (71.84% vs 70.1%) without demographic labels. Accepted at COLM 2026 and written up as my MS thesis."
              ]
            },
            {
              date: '2025 - 2026',
              role: 'Research Collaborator',
              company: 'UNC Chapel Hill, with Prof. Neil Gaikwad',
              points: [
                'Tested whether five LLMs answer a validated abortion-stigma scale coherently across 627 personas. All five raised worries about judgment for Black personas, opposite to the human direction, and the shift was significant in four.',
                'Implemented the reliability and validity screen for applying a human scale to model outputs (Cronbach\'s alpha, inter-subscale correlations), which excluded one of six models as unreliable.'
              ]
            },
            {
              date: 'Jun 2025 - Aug 2025',
              role: 'Applied Scientist Intern',
              company: 'Pavo AI, San Francisco',
              points: [
                "Trained a process reward model that grades each intermediate step of a planning agent, scoring correctness and fit to the client's persona, and used it to steer which branches the agent's search expands in a customer-facing product.",
                'Built PersonaBench, a 3,000-trajectory preference corpus for training it, through a student-teacher pipeline where the teacher verified every retrieved source and flagged hallucinations before a trajectory entered training.'
              ]
            },
            {
              date: 'Jan 2024 - May 2024',
              role: 'Machine Learning Intern, Video Understanding',
              company: 'Indian Institute of Technology, Delhi',
              points: [
                'Managed data design, collection, and evaluation for video-face recognition research in law enforcement scenarios.',
                'Deployed state-of-the-art face recognition models achieving 85% Top-1 accuracy on subjects with variations in height and angle.'
              ]
            },
            {
              date: 'May 2023 - Aug 2024',
              role: 'Machine Learning Research Intern',
              company: 'TCS Research',
              points: [
                'Summer internship, then remote collaboration through publication. First-authored the KDD 2024 paper on a multi-agent system that handles four time-series tasks (forecasting, imputation, classification, anomaly detection) with 2B to 8B models. A master agent routes each request to a sub-agent tuned with instruction tuning and DPO.',
                'Ran experiments for three workshop papers at ICML 2024 and AAAI 2024.'
              ]
            },
            {
              date: '2023',
              role: 'Research Intern',
              company: 'AI Institute, University of South Carolina',
              points: [
                'Co-authored RESTORE with Prof. Amitava Das and Prof. Amit Sheth. It scores graph embeddings by how much of a knowledge graph they can reconstruct.'
              ]
            }
          ].map((exp, idx) => (
            <div key={idx} className="grid md:grid-cols-5 gap-8">
              <div className="md:col-span-1">
                <span className="font-mono text-sm font-black text-gray-400 uppercase tracking-widest">{exp.date}</span>
              </div>
              <div className="md:col-span-4 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.role}</h3>
                <p className="text-blue-600 font-bold mb-6">
                  {exp.company}
                  {exp.link && (
                    <a href={exp.link.url} target="_blank" rel="noopener noreferrer" className="ml-3 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 transition-colors" aria-label={`${exp.company}, ${exp.link.label}`}>
                      <ExternalLink size={14} /> {exp.link.label}
                    </a>
                  )}
                </p>
                <ul className="space-y-4">
                  {exp.points.map((p, i) => (
                    <li key={i} className="flex gap-4 text-gray-600 leading-relaxed">
                      <div className="mt-2 shrink-0 w-2 h-2 rounded-full bg-blue-600"></div>
                      <p>{p}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Research Section, placed before Projects so publications are the
          first substantive block a visitor scrolls into. */}
      <Section id="research" title="Research & Publications">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-6 font-mono">Papers & Preprints</h3>
        <div className="grid gap-6 mb-16">
          {conferencePubs.map((pub, idx) => <PubCard key={idx} pub={pub} />)}
        </div>
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-6 font-mono">Workshop Papers</h3>
        <div className="grid gap-6">
          {workshopPubs.map((pub, idx) => <PubCard key={idx} pub={pub} />)}
        </div>
      </Section>

      {/* Featured Projects */}
      <Section id="projects" title="Core Projects">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-6 font-mono">AI Safety & Evaluation</h3>
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <ProjectCard
            title="UNMASK, Causal Verification of Spurious Shortcuts"
            date="2025-2026"
            org="COLM 2026"
            description={[
              "Discovers, causally verifies, and mitigates spurious shortcuts in text classifiers without human annotation. It rediscovers the known lexical-overlap and negation biases in MNLI on its own and verifies 9 of 10 candidate features on BERT and 6 on RoBERTa. Reweighting on those features lifts BERT's HANS accuracy by 12.58 pp.",
              "Run on RewardBench2 preference labels, the discovery stage surfaced candidate surface-form correlations. In the Safety subset, refusal phrasing on personal-information prompts predicts the chosen response at an odds ratio of 161, and in Focus, length and formatting dominate."
            ]}
            links={[
              {icon: "external", label: "Paper", url: "https://arxiv.org/abs/2608.09209"},
              {icon: "play", label: "Poster", url: "/UNMASK_COLM2026_poster.pdf"}
            ]}
          />
          <ProjectCard
            title="RL Post-Training in a Simulated Robot Environment"
            date="In progress"
            org="RL Environments"
            description={[
              "Building a family of simulated robot tasks that a model drives through tool calls, with a program that checks the end state. A strong teacher and a small student from the same model family share the harness.",
              "Next, I fine-tune the student on teacher trajectories, distill on-policy with the teacher scoring every token the student produces, then run GRPO with the checker as the reward, and compare what each stage adds on held-out tasks."
            ]}
          />
          <ProjectCard
            title="WeightLiftingBench: Can LLMs Write Neural Network Weights?"
            date="Nov 2026"
            org="Vals AI Hackathon · 1st Place"
            description={[
              "A team benchmark that won 1st place in the Evals track. It scores three weight-space skills separately: compiling a known program into weights, telling what a trained network learned, and writing a network for a task normally left to gradient descent.",
              "At the hackathon I built the track where a model writes all 10,378 weights of a CNN from 100 CIFAR-10 images. The best model-written network only matched gradient descent on those same images (0.281 vs 0.255) and fell below a linear classifier (0.382)."
            ]}
            links={[
              {icon: "code", label: "GitHub", url: "https://github.com/tyranasaurus/WeightLiftingBench"},
              {icon: "external", label: "Blog post", url: "https://uditrana.github.io/blog/weightliftingbench/"},
              {icon: "x", label: "X thread", url: "https://x.com/chidaksh_r/status/2124037987407171785"}
            ]}
          />
          <ProjectCard
            title="A Robot Task That Claude Code Fails, Checked for Fairness"
            date="Nov 2026"
            org="Agent Benchmark Design"
            description={[
              "A Harbor task where a seven-joint MuJoCo arm gets one try to catch a part rolling past, with only a palm camera and no signal that the catch worked. Claude Code with Opus 5.5 passed each easier version I escalated from, then failed this one in all three runs: two clean failures and a third that lost the part before a network error cut it off.",
              "An oracle limited to the agent's own observations passes 20 of 20 sensing-error draws, so the task is solvable from what the agent sees, and the programmatic grader rejects tap-then-grip tricks. Began as a work test."
            ]}
            links={[
              {icon: "code", label: "Code and run report", url: "https://github.com/chidaksh/benchmarking"}
            ]}
          />
          <ProjectCard
            title="Reducing Deception in Qwen3.5-9B"
            date="Oct 2026"
            org="Honesty Evaluation"
            description={[
              "Cut the MASK lie rate on four held-out archetypes by 35.2 points (29.5 with thinking on) with a GEPA-searched developer prompt and no weight updates. That is over three times the 10.4-point gain of the MASK paper's own honesty prompt, re-run on the same model and judges.",
              "Measured what capability benchmarks miss: the prompt followed fewer legitimate operator instructions and lost 4.4 points on IFEval. Activation steering never beat noise, and LoRRA's one working setting cost 19.6 points on GSM8K. Began as a work test."
            ]}
            links={[
              {icon: "code", label: "Code", url: "https://github.com/chidaksh/reducing-deception"},
              {icon: "external", label: "Writeup", url: "https://github.com/chidaksh/reducing-deception/blob/main/paper/writeup.pdf"}
            ]}
          />
          <ProjectCard
            title="Unlearning Robustness: Can Cheap Signals Predict Relearning?"
            date="2026"
            org="AI Safety"
            description={[
              "Tested whether cheap, attack-free signals on an unlearned checkpoint predict how much knowledge a relearning attack recovers, across 8 methods and 32 OpenUnlearning Llama-3.2-1B checkpoints on TOFU, with a leave-one-method-out criterion fixed in advance. Quantization and direction ablation recovered nothing at this scale.",
              "No signal predicted recovery across methods. A ρ = +0.90 on 5 checkpoints fell to −0.35 on 27, and leave-one-method-out was at chance (3/8). Weight distance's ρ = −0.85 came from within each method's sweep."
            ]}
          />
        </div>
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-6 font-mono">Earlier Work</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <ProjectCard
            title="CreativeIQ: An LLM Judge That Audits Itself"
            date="2026"
            org="Evaluation Methodology"
            description={[
              "Scores marketing creative variants with an LLM judge against four synthetic personas, and checks the judge before its scores count: Krippendorff's alpha across repeated runs, a Spearman position-bias test, and persona-collapse detection.",
              "A minimum-detectable-effect rule reports a gap inside the noise floor as a close call, backed by paired bootstrap CIs, Cohen's d, a React dashboard and 57 tests."
            ]}
            links={[
              {icon: "code", label: "Code", url: "https://github.com/chidaksh/gallium"},
              {icon: "play", label: "Dashboard", url: "https://chidaksh.github.io/gallium/ui_kits/dashboard/"}
            ]}
          />
          <ProjectCard
            title="OncoAgentMTB"
            date="2025"
            org="MedGemma Challenge"
            description={[
              "Designed a 3-stage multi-agent pipeline using Google's HAI-DEF ecosystem (MedGemma 1.5, 27B, TxGemma) for molecular tumor board automation.",
              "Achieved 79% somatic variant classification accuracy and F1 of 0.73 on PubMedQA, reducing clinical prep from ~3 hours to <30 minutes per patient."
            ]}
          />
          <ProjectCard
            title="Soccer Commentary Generation"
            date="2024"
            org="Multimodal Research"
            description={[
              "Built a browser automation pipeline using Playwright and BeautifulSoup to collect video data from YouTube, handling dynamic rendering, rate limiting, and structured metadata extraction.",
              "Fine-tuned a video-language model with progressive fine-tuning after diagnosing a temporal consistency failure mode, improving BLEU-4 by 322% and CIDEr by 72%."
            ]}
            links={[
              {icon: "code", label: "Code", url: "https://github.com/chidaksh/SoccerCommentary"},
              {icon: "external", label: "Arxiv", url: "https://arxiv.org/pdf/2508.07543"}
            ]}
          />
          <ProjectCard
            title="Intelligent Planner, a Dynamic LLM Query Router"
            date="2024"
            org="Full-Stack AI System"
            description={[
              "Benchmarked four models across eight task domains drawn from MMLU, GSM8K, SQuAD and PIQA and found none led everywhere, so a fine-tuned classifier sends each query to the model measured best on its domain.",
              "Engineered end-to-end deployment with FastAPI backend, React frontend, and a continuous evaluation system that monitors model quality and flags regressions."
            ]}
            links={[
              {icon: "code", label: "Code", url: "https://github.com/chidaksh/PrismLLM"},
              {icon: "external", label: "Report", url: "https://github.com/chidaksh/PrismLLM/blob/master/Intelligent_Planner.pdf"}
            ]}
          />
          <ProjectCard
            title="PredictiveAgent (NL2PQL)"
            date="2024"
            org="Kumo.ai Ecosystem"
            description={[
              "Built an autonomous agentic system to convert natural language into PQL for Relational Foundation Models with automatic graph denormalization.",
              "Delivered data-driven strategy reports with native explanations for zero-shot relational predictions."
            ]}
            links={[
              {icon: "code", label: "Github", url: "https://github.com/chidaksh/NL2PQL"}
            ]}
          />
          <ProjectCard
            title="Comparative Analysis of LLM Agents for API Tool Use"
            date="2024"
            org="Inter IIT Techfest"
            description={[
              "Evaluated agentic reasoning strategies (CoT, ReAct, DFSDT) across tool-selection accuracy and response latency for production deployment.",
              "Demonstrated CoT achieves 87.5% tool-selection accuracy while being 5x faster than DFSDT-based ToolLLM framework."
            ]}
            links={[
              {icon: "code", label: "Code", url: "https://github.com/chidaksh/InterIIT/tree/master/InterIIT24"},
              {icon: "external", label: "Report", url: "https://github.com/chidaksh/InterIIT/blob/master/InterIIT24/Final_Report.pdf"}
            ]}
          />
        </div>
      </Section>

      {/* Teaching & Service Section */}
      <Section id="teaching" title="Teaching & Service">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <BookOpen size={20} className="text-blue-600" /> Teaching
            </h3>
            <div className="space-y-6">
              {[
                {
                  role: 'Summer School Teacher',
                  org: 'UNC School of Medicine',
                  date: 'Summer 2025',
                  detail: 'Delivered lecture series on statistics and ML fundamentals including linear regression and SVMs, applied to neuroscience and medical imagery, for high school students.'
                },
                {
                  role: 'Graduate Teaching Assistant',
                  org: 'UNC School of Data Science and Society, DATA 110',
                  date: '2025 - 2026',
                  detail: 'Led lab recitations covering probability, statistics, and Python for 60+ undergraduates in Intro to Data Science.'
                },
                {
                  role: 'Undergraduate Teaching Assistant',
                  org: 'IIT Dharwad',
                  date: '2023',
                  detail: 'Assisted with introductory courses in C, Python, and Software Systems Lab. Delivered workshops and guest lectures.'
                }
              ].map((t, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <h4 className="font-bold text-gray-900">{t.role}</h4>
                  <p className="text-blue-600 text-sm font-semibold">{t.org}</p>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mt-1 mb-3 font-mono">{t.date}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{t.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <User size={20} className="text-blue-600" /> Academic Service
            </h3>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900 mb-4">Conference Reviewer</h4>
              <div className="space-y-3">
                {[
                  { venue: 'ACL', full: 'Association for Computational Linguistics' },
                  { venue: 'COLM', full: 'Conference on Language Modeling' },
                  { venue: 'AIES', full: 'AAAI/ACM Conference on AI, Ethics, and Society' }
                ].map((r, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-600 shrink-0"></div>
                    <div>
                      <span className="font-bold text-gray-900 font-mono">{r.venue}</span>
                      <span className="text-gray-400 text-sm ml-2">{r.full}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mt-6">
              <h4 className="font-bold text-gray-900 mb-4">Community Leadership</h4>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-2"></div>
                <div>
                  <span className="font-bold text-gray-900">Space Data Science Club Secretary</span>
                  <span className="text-gray-400 text-sm ml-2">at IIT Dharwad, 2021-2023</span>
                  <p className="text-gray-600 text-sm mt-1">Directed a 30-member team and trained 50+ students in Python and data visualization.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Awards Band */}
      <div className="bg-blue-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center gap-2">
            <Trophy size={22} className="text-blue-600" /> Awards & Recognition
          </h3>
          {/* Flex rather than grid so a partial last row stays centered. */}
          <div className="flex flex-wrap justify-center gap-6">
            {[
              {
                title: '1st Place, Evals Track',
                detail: 'Vals AI Hackathon, San Francisco (team)',
                year: '2026'
              },
              {
                title: 'EleutherAI SOAR Fellow',
                detail: 'Advised by Gonçalo Paulo',
                year: '2026'
              },
              {
                title: 'BlueDot Impact',
                detail: 'AI Safety Technical & Frontier AI Governance',
                year: '2026'
              },
              {
                title: 'Top 1% Selected',
                detail: 'Google Research Week, Bangalore',
                year: '2024'
              },
              {
                title: '4th Place',
                detail: 'Inter IIT Tech Meet, Open Domain QA',
                year: '2023'
              },
              {
                title: 'MLSS 2022, Krakow',
                detail: 'Fully Funded International Scholarship',
                year: '2022'
              }
            ].map((award, i) => (
              <div key={i} className="w-full md:w-[calc(33.333%-1rem)] bg-white p-6 rounded-2xl border border-blue-100 shadow-sm text-center">
                <p className="text-blue-600 font-black text-lg mb-1">{award.title}</p>
                <p className="text-gray-600 text-sm">{award.detail}</p>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mt-2 font-mono">{award.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills & Education Section */}
      <div id="skills" className="bg-gray-900 py-24 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.1),transparent)]"></div>
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
                <GraduationCap className="text-blue-500" /> Education
              </h2>
              <div className="space-y-12">
                <div className="relative pl-8 border-l-2 border-gray-800">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full"></div>
                  <p className="text-blue-500 text-xs font-black uppercase tracking-widest mb-2 font-mono">2024 - 2026</p>
                  <h4 className="text-2xl font-bold mb-1">MS in Computer Science</h4>
                  <p className="text-gray-400 font-medium">UNC Chapel Hill</p>
                  <p className="text-sm text-gray-500 mt-2">GPA 4.0/4.0, advised by Prof. Shashank Srivastava</p>
                  <p className="text-sm text-gray-500 mt-1">Thesis: UNMASK: Discovering and Causally Verifying Spurious Shortcuts in Text Classifiers</p>
                </div>
                <div className="relative pl-8 border-l-2 border-gray-800">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-gray-700 rounded-full"></div>
                  <p className="text-gray-500 text-xs font-black uppercase tracking-widest mb-2 font-mono">2020 - 2024</p>
                  <h4 className="text-2xl font-bold mb-1">B.Tech in Computer Science</h4>
                  <p className="text-gray-400 font-medium">IIT Dharwad</p>
                  <p className="text-sm text-gray-500 mt-2">GPA 9.24/10, advised by Prof. Prabuchandran K.J. and Prof. Rajshekhar Bhat</p>
                </div>
              </div>
            </div>

            <div className="space-y-12">
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                <ShieldCheck className="text-blue-500" /> Core Interests
              </h2>
              <div className="flex flex-wrap gap-3">
                {["Reward & Verifier Auditing", "Evaluation Design", "LLM-as-Judge Validation", "Agent Trace Analysis", "Shortcut & Benchmark Auditing", "Adversarial Robustness", "Machine Unlearning", "Interpretability / SAEs", "Causal Verification", "Honesty & Deception Evals", "RL Environments", "On-Policy Distillation", "Post-Training (SFT, DPO, GRPO, PRM)"].map(s => (
                  <span key={s} className="px-5 py-3 bg-blue-500/10 border border-blue-500/30 rounded-2xl text-blue-400 font-semibold text-sm">
                    {s}
                  </span>
                ))}
              </div>

              <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                <Zap className="text-blue-500" /> Technical Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {["Python", "PyTorch", "JAX", "C++", "HuggingFace", "TRL", "PEFT/LoRA", "TransformerLens", "OpenUnlearning", "Inspect AI", "Harbor", "Modal", "MuJoCo", "MCP", "LangChain", "LangGraph", "LlamaIndex", "vLLM", "FAISS", "Weights & Biases", "Slurm", "Docker", "AWS", "FastAPI", "React", "TypeScript"].map(s => (
                  <span key={s} className="px-4 py-2 bg-gray-800 rounded-xl text-sm font-medium border border-gray-700">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Get in Touch */}
      <section id="contact" className="scroll-mt-20 relative overflow-hidden">
        <div className="bg-gradient-to-br from-gray-900 via-blue-950 to-indigo-950 py-24 px-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.15),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.1),transparent_50%)]"></div>
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
              Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Together</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed max-w-xl mx-auto">
              I'm open to research and industry roles in AI safety, evaluation, and RL post-training. Whether it's a collaboration, a role, or just a conversation about alignment, I'd love to hear from you.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <a href="mailto:chidakshravuru@gmail.com" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center gap-3">
                <Mail size={20} /> chidakshravuru@gmail.com
              </a>
              <a href="/Chidaksh_Ravuru_CV.pdf" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-bold transition-all border border-white/10 flex items-center gap-3">
                <FileDown size={20} /> Download CV
              </a>
            </div>
            <div className="flex justify-center gap-4">
              {socialLinks.map(social => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="p-4 text-gray-500 hover:text-blue-400 hover:bg-white/5 rounded-2xl transition-all"
                >
                  <social.Icon size={22} />
                </a>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-6 mt-10 text-gray-500 text-sm font-mono">
              <span className="flex items-center gap-2"><MapPin size={14} /> Round Rock, TX</span>
              <span className="flex items-center gap-2"><Calendar size={14} /> Available Immediately</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-white text-center border-t border-gray-50">
        <p className="text-gray-300 text-[10px] uppercase tracking-[0.2em] font-black">
          &copy; 2026 Chidaksh Ravuru
        </p>
      </footer>
    </div>
  );
};

export default App;
