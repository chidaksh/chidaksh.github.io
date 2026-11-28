import React, { useState, useEffect } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  GraduationCap,
  FileText,
  Menu,
  X,
  MapPin,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

// lucide's `X` is the close glyph (used by the mobile menu), and the library
// ships no X brand mark, so the logo is drawn here with the same `size` prop.
const XLogo = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const URL = {
  email: 'mailto:chidakshravuru@gmail.com',
  cv: '/Chidaksh_Ravuru_CV.pdf',
  scholar: 'https://scholar.google.com/citations?user=kxuIl3wAAAAJ&hl=en',
  github: 'https://github.com/chidaksh',
  x: 'https://x.com/chidaksh_r',
  linkedin: 'https://www.linkedin.com/in/chidaksh/',
  advisor: 'https://www.ssriva.com/',
  lab: 'https://l3-unc.github.io/',
  unc: 'https://cs.unc.edu/',
  eleuther: 'https://www.eleuther.ai/',
  soar: 'https://github.com/soar-eleuther-i6-hierarchy/soar-eleuther-i6-hierarchy',
  unmask: 'https://arxiv.org/abs/2608.09209',
  poster: '/UNMASK_COLM2026_poster.pdf',
  bc: 'https://arxiv.org/abs/2512.13142',
  vals: 'https://www.vals.ai/hackathon',
  wlb: 'https://github.com/tyranasaurus/WeightLiftingBench',
  wlbBlog: 'https://uditrana.github.io/blog/weightliftingbench/',
  wlbThread: 'https://x.com/chidaksh_r/status/2124037987407171785',
  robot: 'https://github.com/chidaksh/benchmarking',
  deception: 'https://github.com/chidaksh/reducing-deception',
  deceptionPdf: 'https://github.com/chidaksh/reducing-deception/blob/main/paper/writeup.pdf'
};

const isExternal = (href) => /^https?:/.test(href);
const newTab = (href) => (isExternal(href) || href.endsWith('.pdf') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

// Inline link used inside prose.
const A = ({ href, children, strong = false }) => (
  <a
    href={href}
    {...newTab(href)}
    className={`text-blue-700 decoration-blue-200 underline-offset-2 hover:underline hover:decoration-blue-500 ${strong ? 'font-semibold' : 'font-medium'}`}
  >
    {children}
  </a>
);

// Small bordered link button: [Paper] [Code] [Poster].
const Pill = ({ href, children, context }) => (
  <a
    href={href}
    {...newTab(href)}
    {...(context ? { 'aria-label': `${children}: ${context}` } : {})}
    className="inline-flex items-center rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 sm:px-2 sm:py-0.5"
  >
    {children}
  </a>
);

const Badge = ({ children, tone = 'blue' }) => {
  const tones = {
    blue: 'bg-blue-50 text-blue-700 ring-blue-100',
    amber: 'bg-amber-50 text-amber-800 ring-amber-200',
    emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    slate: 'bg-slate-100 text-slate-600 ring-slate-200'
  };
  return (
    <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${tones[tone]}`}>
      {children}
    </span>
  );
};

const Section = ({ id, title, aside, children }) => (
  <section id={id} className="scroll-mt-20 py-10">
    <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-slate-200 pb-2">
      <h2 className="text-xl font-bold tracking-tight text-slate-900">{title}</h2>
      {aside}
    </div>
    {children}
  </section>
);

const SubHeading = ({ children, className = '' }) => (
  <h3 className={`font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 ${className}`}>{children}</h3>
);

// ---------------------------------------------------------------- data

const NEWS_TAGS = {
  award: { label: 'award', dot: 'bg-amber-400' },
  paper: { label: 'paper', dot: 'bg-blue-500' },
  release: { label: 'release', dot: 'bg-emerald-500' },
  talk: { label: 'talk', dot: 'bg-violet-500' },
  role: { label: 'role', dot: 'bg-slate-500' },
  milestone: { label: 'milestone', dot: 'bg-slate-400' }
};

const B = ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>;

// Newest first. The first NEWS_VISIBLE items show by default.
const NEWS_VISIBLE = 6;
const newsItems = [
  {
    date: 'Nov 2026',
    tag: 'award',
    body: <>Our team won <B>1st place</B> in the Evals track at the <A href={URL.vals}>Vals AI hackathon</A> with <A href={URL.wlb}>WeightLiftingBench</A>, which tests whether LLMs can write neural network weights directly. I built the track where a model writes every weight of a CIFAR-10 network (<A href={URL.wlbBlog}>blog</A>, <A href={URL.wlbThread}>thread</A>).</>
  },
  {
    date: 'Nov 2026',
    tag: 'release',
    body: <>Built a <A href={URL.robot}>robot-arm task</A> that Claude Code with Opus 5.5 failed in all three runs, while an oracle limited to the agent's own observations passed 20 of 20.</>
  },
  {
    date: 'Oct 2026',
    tag: 'milestone',
    body: <>Finished the <A href={URL.eleuther}>EleutherAI</A> SOAR fellowship. Our pod found that only about 1% of the proposed hierarchy edges in a released Gemma-2-2B Matryoshka SAE survive every check (<A href={URL.soar}>project</A>).</>
  },
  {
    date: 'Oct 2026',
    tag: 'release',
    body: <>Released a study on <A href={URL.deceptionPdf}>reducing deception in Qwen3.5-9B</A>. A searched developer prompt cut the MASK lie rate by 35.2 points, at costs the capability benchmarks missed.</>
  },
  {
    date: 'Oct 2026',
    tag: 'talk',
    body: <>Presented <A href={URL.unmask}>UNMASK</A> as a poster at <B>COLM 2026</B> in San Francisco (<A href={URL.poster}>poster</A>).</>
  },
  {
    date: 'Sep 2026',
    tag: 'paper',
    body: <>Posted the retitled <A href={URL.bc}>Behavioral Coherence</A> preprint, a method for evaluating LLMs in sensitive domains.</>
  },
  {
    date: 'Aug 2026',
    tag: 'paper',
    body: <>The <A href={URL.unmask}>UNMASK camera-ready</A> is on arXiv.</>
  },
  {
    date: 'Jul 2026',
    tag: 'paper',
    body: <>UNMASK was accepted at <B>COLM 2026</B>.</>
  },
  {
    date: 'Jun 2026',
    tag: 'role',
    body: <>Joined <B>Excipy</B> as an AI Research Engineer, building an LLM pharma-analysis pipeline that grounds each number in a cited source.</>
  },
  {
    date: 'Jun 2026',
    tag: 'award',
    body: <>Selected as an <A href={URL.eleuther}>EleutherAI</A> SOAR Fellow, working on hierarchy diagnostics for sparse autoencoders.</>
  },
  {
    date: 'May 2026',
    tag: 'milestone',
    body: <>Finished my MS in Computer Science at UNC Chapel Hill, advised by <A href={URL.advisor}>Prof. Shashank Srivastava</A>.</>
  },
  {
    date: 'May 2026',
    tag: 'milestone',
    body: <>Completed the BlueDot Impact AI Safety Technical and Frontier AI Governance courses.</>
  }
];

const publications = [
  {
    title: 'UNMASK: Discovering and Causally Verifying Spurious Shortcuts in Text Classifiers',
    url: URL.unmask,
    authors: 'Chidaksh Ravuru, Shashank Srivastava',
    venue: 'Conference on Language Modeling (COLM), 2026',
    thumb: '/thumbs/unmask.webp',
    badges: [{ text: 'MS thesis', tone: 'slate' }],
    links: [{ label: 'arXiv', url: URL.unmask }, { label: 'Poster', url: URL.poster }]
  },
  {
    title: 'Behavioral Coherence: A Method for Sensitive-Domain LLM Evaluation',
    url: URL.bc,
    authors: 'Anika Sharma, Malavika Mampally, Chidaksh Ravuru, Kandyce Brennan, Neil Gaikwad',
    venue: 'Preprint, 2025',
    thumb: '/thumbs/behavioral-coherence.webp',
    links: [{ label: 'arXiv', url: URL.bc }]
  },
  {
    title: 'Agentic Retrieval-Augmented Generation for Time Series Analysis',
    url: 'https://arxiv.org/abs/2408.14484',
    authors: 'Chidaksh Ravuru, Sagar Srinivas Sakhinana, Venkataramana Runkana',
    venue: 'KDD, 2024',
    thumb: '/thumbs/kdd.webp',
    links: [{ label: 'arXiv', url: 'https://arxiv.org/abs/2408.14484' }]
  },
  {
    title: 'RESTORE: Graph Embedding Assessment Through Reconstruction',
    url: 'https://arxiv.org/abs/2308.14659',
    authors: 'Hong Yung Yip, Chidaksh Ravuru, Neelabha Banerjee, Shashwat Jha, Amit Sheth, Aman Chadha, Amitava Das',
    venue: 'Preprint, 2023',
    thumb: '/thumbs/restore.webp',
    links: [{ label: 'arXiv', url: 'https://arxiv.org/abs/2308.14659' }]
  }
];

const workshopPubs = [
  {
    title: 'Parameter-Efficient Quantized Mixture-of-Experts Meets Vision-Language Instruction Tuning for Semiconductor Electron Micrograph Analysis',
    url: 'https://arxiv.org/abs/2408.15305',
    authors: 'Sagar Srinivas Sakhinana, Chidaksh Ravuru, Geethan Sannidhi, Venkataramana Runkana',
    venue: 'ICML 2024 Workshop on Foundation Models in the Wild',
    links: [{ label: 'arXiv', url: 'https://arxiv.org/abs/2408.15305' }]
  },
  {
    title: 'Foundational Model for Electron Micrograph Analysis: Instruction-Tuning Small-Scale Language-and-Vision Assistant for Enterprise Adoption',
    url: 'https://arxiv.org/abs/2408.13248',
    authors: 'Sagar Srinivas Sakhinana, Chidaksh Ravuru, Geethan Sannidhi, Venkataramana Runkana',
    venue: 'ICML 2024 Workshop on ML for Life and Material Science',
    links: [{ label: 'arXiv', url: 'https://arxiv.org/abs/2408.13248' }]
  },
  {
    title: 'Reprogramming Foundational Large Language Models (LLMs) for Enterprise Adoption for Spatio-Temporal Forecasting Applications',
    url: 'https://arxiv.org/abs/2408.14387',
    authors: 'Sagar Srinivas Sakhinana, Chidaksh Ravuru, Geethan Sannidhi, Venkataramana Runkana',
    venue: 'AAAI 2024 Workshop on Deployable AI',
    links: [{ label: 'arXiv', url: 'https://arxiv.org/abs/2408.14387' }]
  }
];

const projects = [
  {
    title: 'RL Post-Training in a Simulated Robot Environment',
    meta: 'RL environments',
    badge: { text: 'In progress', tone: 'emerald' },
    body: "A family of simulated robot tasks that a model drives through tool calls, scored by a program that checks the end state. Next, I fine-tune a small student on a strong teacher's trajectories, distill on-policy with the teacher scoring every token, then run GRPO with the checker as the reward, and compare what each stage adds on held-out tasks."
  },
  {
    title: 'WeightLiftingBench: Can LLMs Write Neural Network Weights?',
    meta: 'Nov 2026 · Benchmark',
    badge: { text: '1st place', tone: 'amber' },
    body: 'A team benchmark that scores three weight-space skills separately: compiling a program into weights, reading what a trained network learned, and writing a network for a task normally left to gradient descent. I built the CIFAR-10 track, where the best model-written CNN only matched gradient descent on the same 100 images (0.281 vs 0.255) and fell below a linear classifier (0.382).',
    links: [{ label: 'Code', url: URL.wlb }, { label: 'Blog', url: URL.wlbBlog }, { label: 'Thread', url: URL.wlbThread }]
  },
  {
    title: 'A Robot Task That Claude Code Fails, Checked for Fairness',
    meta: 'Nov 2026 · Agent evaluation',
    body: "A Harbor task where a seven-joint MuJoCo arm gets one try to catch a rolling part from a palm camera. Claude Code with Opus 5.5 failed all three runs (one cut off by a network error after the part was already lost), while an oracle limited to the agent's own observations passed 20 of 20 sensing-error draws. Began as a work test.",
    links: [{ label: 'Code & run report', url: URL.robot }]
  },
  {
    title: 'Reducing Deception in Qwen3.5-9B',
    meta: 'Oct 2026 · Honesty evaluation',
    body: "A GEPA-searched developer prompt cut the MASK lie rate on held-out archetypes by 35.2 points with no weight updates, over three times the gain of MASK's own honesty prompt. It also followed fewer legitimate operator instructions and lost 4.4 points on IFEval. Activation steering never beat noise, and LoRRA's one working setting cost 19.6 points on GSM8K. Began as a work test.",
    links: [{ label: 'Code', url: URL.deception }, { label: 'Writeup', url: URL.deceptionPdf }]
  },
  {
    title: 'Can Cheap Signals Predict Relearning After Unlearning?',
    meta: '2026 · Unlearning robustness',
    body: 'Tested whether attack-free signals on an unlearned checkpoint predict how much a relearning attack recovers, across 8 methods and 32 OpenUnlearning Llama-3.2-1B checkpoints on TOFU, with a leave-one-method-out criterion fixed in advance. None did: a ρ = +0.90 on 5 checkpoints fell to −0.35 on 27, and held-out ranking was at chance (3 of 8).'
  }
];

const earlierWork = [
  {
    title: 'Soccer Commentary Generation',
    year: '2025',
    line: 'Built a YouTube highlights dataset and fine-tuned a video-language model to generate commentary for short soccer clips.',
    links: [{ label: 'Code', url: 'https://github.com/chidaksh/SoccerCommentary' }, { label: 'arXiv', url: 'https://arxiv.org/abs/2508.07543' }]
  },
  {
    title: 'Intelligent Planner, a Dynamic LLM Query Router',
    year: '2025',
    line: 'Benchmarked four models across eight task domains, found none led everywhere, and built a router that sends each query to the model measured best on its domain.',
    links: [{ label: 'Code', url: 'https://github.com/chidaksh/PrismLLM' }, { label: 'Report', url: 'https://github.com/chidaksh/PrismLLM/blob/master/Intelligent_Planner.pdf' }]
  },
  {
    title: 'PredictiveAgent (NL2PQL)',
    year: '2024',
    line: "An agent that converts natural-language questions into PQL for Kumo's relational foundation model, with automatic graph denormalization and strategy reports.",
    links: [{ label: 'Code', url: 'https://github.com/chidaksh/NL2PQL' }]
  },
  {
    title: 'OncoAgentMTB',
    year: '2025',
    line: "A three-stage multi-agent pipeline on Google's HAI-DEF models (MedGemma, TxGemma) for molecular tumor board preparation."
  },
  {
    title: 'Comparing LLM Agents for API Tool Use',
    year: '2024',
    line: 'Compared CoT, ReAct and DFSDT agents on tool-selection accuracy and latency, for the Inter IIT Tech Meet.',
    links: [{ label: 'Code', url: 'https://github.com/chidaksh/InterIIT/tree/master/InterIIT24' }, { label: 'Report', url: 'https://github.com/chidaksh/InterIIT/blob/master/InterIIT24/Final_Report.pdf' }]
  },
  {
    title: 'CreativeIQ',
    year: '2026',
    line: "An LLM-judge harness for marketing creative that audits its own judge with Krippendorff's alpha across runs, a position-bias test and a minimum-detectable-effect rule.",
    links: [{ label: 'Code', url: 'https://github.com/chidaksh/gallium' }, { label: 'Dashboard', url: 'https://chidaksh.github.io/gallium/ui_kits/dashboard/' }]
  }
];

const experience = [
  {
    date: 'Jun 2026 – Present',
    role: 'AI Research Engineer',
    org: 'Excipy LLC',
    where: 'Remote',
    summary: 'Building a platform that turns one drug name into a sourced market-entry report in about two minutes.',
    details: [
      'Built a platform that turns one drug name into a sourced market-entry report in about two minutes for under 65 cents. It draws on more than 15 public US, Canadian, EU and UK data sources and answers repeat searches from S3 with zero model calls.',
      'Audited a hand-typed pharmacogenomic evidence table against live PharmGKB and found 6 of 17 rows claiming grades the source did not support. Rebuilt it as a genetics table of 16,246 sourced rows across 947 drugs, and assembled a 476,457-record reference database of drugs, companies and licences that a person approves before release.',
      "Found that the inherited benchmark's deliberately bad control ranked first, then gated every change on a hand-labelled acceptance set and started a two-annotator human benchmark for the LLM judge."
    ]
  },
  {
    date: 'Jul – Oct 2026',
    role: 'Research Fellow',
    org: 'EleutherAI SOAR',
    orgUrl: URL.eleuther,
    where: 'Advised by Gonçalo Paulo',
    summary: 'Audited whether hierarchical sparse autoencoders recover the parent-child feature structure they claim.',
    link: { label: 'Project', url: URL.soar },
    details: [
      'Our pod audited whether hierarchical SAEs (Matryoshka SAEs, Temporal SAEs, Priors in Time) recover parent-child feature structure, using a metric battery and testbeds with known ground truth: planted synthetic dictionaries, trained toys and PCFG corpora. I built the synthetic-dictionary testbeds.',
      'In the released Gemma-2-2B Matryoshka SAE at layer 12, only 16 of 1,473 proposed hierarchy edges (about 1%) survived every check. The standard containment test mostly measures firing rate, so a latent active on 85% of tokens "contains" 85% of any independent latent.'
    ]
  },
  {
    date: 'Aug 2024 – May 2026',
    role: 'Graduate Research Assistant',
    org: 'UNC Chapel Hill',
    orgUrl: URL.lab,
    where: 'Advised by Prof. Shashank Srivastava',
    summary: 'Built UNMASK (COLM 2026), which became my MS thesis.',
    details: [
      'Built UNMASK, an annotation-free pipeline that finds which shortcuts a text classifier uses. An LLM proposes candidate features as executable boolean expressions, a held-out re-test with FDR control filters them, and counterfactual edits test whether removing each one shifts the prediction. On MNLI it recovered the known lexical-overlap and negation biases, confirming 9 of 10 features on BERT and 6 on RoBERTa.',
      "Used as annotation-free groups, those features let PoE reweighting raise BERT's HANS accuracy by 12.58 pp (3-seed mean) with MNLI-matched within 1.2 pp, and let DFR match hand-labelled worst-group accuracy on CivilComments-WILDS (71.84% vs 70.1%) without demographic labels."
    ]
  },
  {
    date: '2025 – 2026',
    role: 'Research Collaborator',
    org: 'UNC Chapel Hill',
    where: 'With Prof. Neil Gaikwad',
    summary: 'Tested whether LLMs answer a validated psychometric scale coherently, for the Behavioral Coherence preprint.',
    details: [
      'Tested whether five LLMs answer a validated abortion-stigma scale coherently across 627 personas. All five raised worries about judgment for Black personas, opposite to the human direction, and the shift was significant in four.',
      "Implemented the reliability and validity screen for applying a human scale to model outputs (Cronbach's alpha, inter-subscale correlations), which excluded one of six models as unreliable."
    ]
  },
  {
    date: 'Jun – Aug 2025',
    role: 'Applied Scientist Intern',
    org: 'Pavo AI',
    where: 'San Francisco',
    summary: 'Trained a process reward model for a planning agent and built the preference data behind it.',
    details: [
      "Trained a process reward model that grades each intermediate step of a planning agent, scoring correctness and fit to the client's persona, and used it to steer which branches the agent's search expands in a customer-facing product.",
      'Built PersonaBench, a 3,000-trajectory preference corpus for training it, through a student-teacher pipeline where the teacher verified every retrieved source and flagged hallucinations before a trajectory entered training.'
    ]
  },
  {
    date: 'Jan – May 2024',
    role: 'Machine Learning Intern, Video Understanding',
    org: 'IIT Delhi',
    summary: 'Data design, collection and evaluation for video face recognition in law-enforcement settings.',
    details: [
      'Managed data design, collection, and evaluation for video-face recognition research in law enforcement scenarios.',
      'Deployed state-of-the-art face recognition models achieving 85% Top-1 accuracy on subjects with variations in height and angle.'
    ]
  },
  {
    date: 'May 2023 – Aug 2024',
    role: 'Machine Learning Research Intern',
    org: 'TCS Research',
    where: 'Advised by Dr. Sagar Srinivas Sakhinana',
    summary: 'First-authored the KDD 2024 paper on agentic retrieval for time series, and ran experiments for three workshop papers.',
    details: [
      'Summer internship, then remote collaboration through publication. First-authored the KDD 2024 paper on a multi-agent system that handles four time-series tasks (forecasting, imputation, classification, anomaly detection) with 2B to 8B models. A master agent routes each request to a sub-agent tuned with instruction tuning and DPO.',
      'Ran experiments for three workshop papers at ICML 2024 and AAAI 2024.'
    ]
  },
  {
    date: '2023',
    role: 'Research Intern',
    org: 'AI Institute, University of South Carolina',
    where: 'With Prof. Amitava Das and Prof. Amit Sheth',
    summary: 'Co-authored RESTORE, which scores graph embeddings by how much of a knowledge graph they can reconstruct.'
  }
];

const education = [
  {
    date: '2024 – 2026',
    degree: 'M.S. in Computer Science',
    school: 'UNC Chapel Hill',
    detail: <>GPA 4.0/4.0 · Advisor: <A href={URL.advisor}>Prof. Shashank Srivastava</A> · Thesis: <em>UNMASK: Discovering and Causally Verifying Spurious Shortcuts in Text Classifiers</em></>
  },
  {
    date: '2020 – 2024',
    degree: 'B.Tech. in Computer Science and Engineering',
    school: 'IIT Dharwad',
    detail: <>GPA 9.24/10 · Advisors: Prof. Prabuchandran K.J. and Prof. Rajshekhar Bhat</>
  }
];

const awards = [
  ['2026', '1st place (team, Evals track), Vals AI Hackathon, San Francisco'],
  ['2026', 'EleutherAI SOAR Fellow, advised by Gonçalo Paulo'],
  ['2026', 'BlueDot Impact: AI Safety Technical and Frontier AI Governance courses'],
  ['2024', 'Top 1% selected, Google Research Week, Bangalore'],
  ['2023', '4th place, Inter IIT Tech Meet, Open Domain QA'],
  ['2022', 'MLSS 2022, Kraków, fully funded scholarship']
];

const teaching = [
  ['2025 – 2026', 'Graduate TA, DATA 110 Intro to Data Science, UNC School of Data Science and Society. Led lab recitations for 60+ undergraduates.'],
  ['Summer 2025', 'Summer school lecturer on statistics and ML for high-school students, UNC School of Medicine.'],
  ['2023', 'Undergraduate TA, Intro to C and Python and Software Systems Lab, IIT Dharwad.']
];

const service = [
  ['Reviewer', 'ACL, COLM, AIES'],
  ['Leadership', 'Secretary, Space Data Science Club, IIT Dharwad (2021 – 2023). Led a 30-member team and trained 50+ students.']
];

const skills = ['Python', 'PyTorch', 'HuggingFace / TRL', 'vLLM', 'Inspect AI', 'Harbor', 'Modal', 'MuJoCo', 'TransformerLens', 'OpenUnlearning', 'MCP', 'Slurm', 'Docker', 'AWS', 'FastAPI', 'React'];

// ---------------------------------------------------------------- pieces

const PubRow = ({ pub }) => (
  <li className={`group grid gap-4 ${pub.thumb ? 'py-5 sm:grid-cols-[176px_1fr]' : 'py-3'}`}>
    {pub.thumb && <a href={pub.url} target="_blank" rel="noopener noreferrer" className="hidden sm:block" tabIndex={-1} aria-hidden="true">
      <img
        src={pub.thumb}
        alt=""
        width="176"
        height="110"
        loading="lazy"
        decoding="async"
        className="h-[110px] w-[176px] rounded-lg border border-slate-200 bg-white object-contain transition-shadow group-hover:shadow-md"
      />
    </a>}
    <div>
      <a href={pub.url} target="_blank" rel="noopener noreferrer" className="font-semibold leading-snug text-slate-900 hover:text-blue-700">
        {pub.title}
      </a>
      <p className="mt-1 text-sm text-slate-600">
        {pub.authors.split('Chidaksh Ravuru').map((part, i, arr) => (
          <React.Fragment key={i}>
            {part}
            {i < arr.length - 1 && <span className="font-semibold text-slate-900 underline decoration-slate-300 underline-offset-2">Chidaksh Ravuru</span>}
          </React.Fragment>
        ))}
      </p>
      <p className="mt-1 text-sm italic text-slate-500">{pub.venue}</p>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        {pub.badges?.map(b => <Badge key={b.text} tone={b.tone}>{b.text}</Badge>)}
        {pub.links.map(l => <Pill key={l.label} href={l.url} context={pub.title}>{l.label}</Pill>)}
      </div>
    </div>
  </li>
);

const ProjectCard = ({ p, wide = false }) => (
  <article className={`flex flex-col rounded-xl border p-5 transition-colors hover:border-blue-200 ${wide ? 'border-emerald-200 bg-emerald-50/40 md:col-span-2' : 'border-slate-200 bg-white'}`}>
    <div className="mb-1.5 flex flex-wrap items-center gap-2">
      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{p.meta}</span>
      {p.badge && <Badge tone={p.badge.tone}>{p.badge.text}</Badge>}
    </div>
    <h3 className="font-semibold leading-snug text-slate-900">{p.title}</h3>
    <p className="mt-2 flex-grow text-sm leading-relaxed text-slate-600">{p.body}</p>
    {p.links && (
      <div className="mt-3 flex flex-wrap gap-1.5">
        {p.links.map(l => <Pill key={l.label} href={l.url} context={p.title}>{l.label}</Pill>)}
      </div>
    )}
  </article>
);

const ExperienceRow = ({ e }) => (
  <li className="grid gap-1 py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
    <span className="pt-0.5 font-mono text-xs text-slate-500">{e.date}</span>
    <div>
      <p className="text-slate-900">
        <span className="font-semibold">{e.role}</span>
        <span className="text-slate-400"> · </span>
        {e.orgUrl ? <A href={e.orgUrl} strong>{e.org}</A> : <span className="font-semibold text-slate-900">{e.org}</span>}
        {e.where && <span className="text-sm text-slate-500"> · {e.where}</span>}
        {e.link && <> <Pill href={e.link.url} context={e.org}>{e.link.label}</Pill></>}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">{e.summary}</p>
      {e.details && (
        <details className="group mt-2">
          <summary aria-label={`Details: ${e.role}, ${e.org}`} className="inline-flex cursor-pointer select-none items-center gap-1 py-1 text-xs font-medium text-slate-500 hover:text-blue-700">
            <ChevronRight size={14} className="transition-transform group-open:rotate-90" /> Details
          </summary>
          <ul className="mt-2 space-y-2 border-l-2 border-slate-100 pl-4">
            {e.details.map((d, i) => (
              <li key={i} className="text-sm leading-relaxed text-slate-600">{d}</li>
            ))}
          </ul>
        </details>
      )}
    </div>
  </li>
);

const ListBlock = ({ title, rows }) => (
  <div>
    <SubHeading className="mb-3">{title}</SubHeading>
    <ul className="space-y-2.5">
      {rows.map(([k, v], i) => (
        <li key={i} className="grid grid-cols-[92px_1fr] gap-3 text-sm">
          <span className="font-mono text-xs leading-5 text-slate-500">{k}</span>
          <span className="leading-relaxed text-slate-700">{v}</span>
        </li>
      ))}
    </ul>
  </div>
);

const socials = [
  { href: URL.email, label: 'Email', Icon: Mail },
  { href: URL.cv, label: 'CV', Icon: FileText },
  { href: URL.scholar, label: 'Scholar', Icon: GraduationCap },
  { href: URL.github, label: 'GitHub', Icon: Github },
  { href: URL.x, label: 'X', Icon: XLogo },
  { href: URL.linkedin, label: 'LinkedIn', Icon: Linkedin }
];

const navItems = [
  { label: 'About', id: 'about' },
  { label: 'News', id: 'news' },
  { label: 'Publications', id: 'publications' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Awards', id: 'more' }
];

// ---------------------------------------------------------------- page

const App = () => {
  const [activeTab, setActiveTab] = useState('about');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAllNews, setShowAllNews] = useState(false);

  useEffect(() => {
    const ids = navItems.map(n => n.id);
    const ACTIVATION_LINE = 120;
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
      // The last section is shorter than the viewport, so pin it at the bottom.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        setActiveTab(ids[ids.length - 1]);
        return;
      }
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= ACTIVATION_LINE) current = id;
      }
      setActiveTab(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMobileMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const toggleNews = () => {
    // Collapsing removes rows above the viewport; bring the list back into view.
    if (showAllNews) document.getElementById('news')?.scrollIntoView({ block: 'start' });
    setShowAllNews(!showAllNews);
  };

  const visibleNews = showAllNews ? newsItems : newsItems.slice(0, NEWS_VISIBLE);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-900">
      <a href="#news" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-blue-700 focus:shadow">
        Skip to content
      </a>
      {/* Top bar */}
      <nav className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? 'border-b border-slate-200 bg-white/85 backdrop-blur-md' : 'bg-white/0'}`}>
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-5">
          <a href="#about" className="flex items-center gap-2 font-semibold tracking-tight text-slate-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-sm font-bold text-white">C</span>
            Chidaksh Ravuru
          </a>
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeTab === item.id ? 'true' : undefined}
                className={`rounded-md px-2.5 py-1.5 text-sm transition-colors ${activeTab === item.id ? 'font-semibold text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
              >
                {item.label}
              </a>
            ))}
            <a href={URL.cv} target="_blank" rel="noopener noreferrer" className="ml-2 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:border-blue-400 hover:text-blue-700">
              CV
            </a>
          </div>
          <button
            className="p-2 text-slate-600 md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div id="mobile-menu" className="flex flex-col gap-1 border-t border-slate-200 bg-white px-5 py-3 md:hidden">
            {[...navItems, { label: 'CV (PDF)', id: 'cv' }].map(item => (
              <a
                key={item.id}
                href={item.id === 'cv' ? URL.cv : `#${item.id}`}
                {...(item.id === 'cv' ? newTab(URL.cv) : {})}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-md px-3 py-2 text-sm ${activeTab === item.id ? 'bg-blue-50 font-medium text-blue-700' : 'text-slate-700'}`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Header and about */}
      <header id="about" className="dot-grid scroll-mt-20 border-b border-slate-100 pt-24 pb-12">
        <div className="mx-auto grid max-w-4xl gap-8 px-5 md:grid-cols-[1fr_200px] md:items-start">
          <div className="order-2 md:order-1">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Chidaksh Ravuru</h1>
            <p className="mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
              Advancing reliable & aligned AI
            </p>
            <p className="mt-3 text-slate-600">
              AI Research Engineer at Excipy · M.S. CS, UNC Chapel Hill
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              Open to research & industry roles
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {socials.map(s => (
                <a key={s.label} href={s.href} {...newTab(s.href)} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-blue-700">
                  <s.Icon size={16} /> {s.label}
                </a>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2">
            <img
              src="/profile.webp"
              alt="Chidaksh Ravuru"
              width="800"
              height="1067"
              decoding="async"
              className="h-24 w-24 rounded-full border border-slate-200 object-cover object-top shadow-sm md:h-[250px] md:w-[200px] md:rounded-2xl md:object-center"
            />
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-4xl space-y-4 px-5 leading-relaxed text-slate-700 [&>*]:max-w-3xl">
          <p>
            I work on <B>AI safety and evaluation</B>. I test whether the signals that certify a model, from benchmark scores and judge ratings to interpretability metrics, measure what they claim. I am an AI Research Engineer at <B>Excipy</B>, and I recently finished an <A href={URL.eleuther}>EleutherAI</A> SOAR fellowship with Gonçalo Paulo.
          </p>
          <p>
            I did my M.S. in Computer Science at <A href={URL.unc}>UNC Chapel Hill</A> with <A href={URL.advisor}>Prof. Shashank Srivastava</A>, where my thesis, <A href={URL.unmask}>UNMASK</A>, appeared at COLM 2026.
          </p>
          <div>
            <p className="font-medium text-slate-900">Right now I work on:</p>
            <ul className="mt-2 space-y-1.5">
              {[
                <>Checking whether evaluations measure what they claim: <A href={URL.wlb}>benchmarks</A>, LLM judges, and <A href={URL.deceptionPdf}>honesty interventions</A> and what they cost.</>,
                <>Testing what models and interpretability metrics actually rely on, with <A href={URL.unmask}>counterfactual interventions</A> and <A href={URL.soar}>planted ground truth</A>.</>,
                <>RL environments and post-training: what fine-tuning, on-policy distillation and GRPO each add.</>
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5">
        {/* News */}
        <Section
          id="news"
          title="News"
          aside={
            newsItems.length > NEWS_VISIBLE && (
              <button onClick={toggleNews} className="inline-flex items-center gap-1 py-1 text-sm font-medium text-slate-500 hover:text-blue-700" aria-expanded={showAllNews} aria-controls="news-list">
                {showAllNews ? 'Show less' : `Show ${newsItems.length - NEWS_VISIBLE} older`}
                <ChevronDown size={16} className={`transition-transform ${showAllNews ? 'rotate-180' : ''}`} />
              </button>
            )
          }
        >
          <ul id="news-list" className="space-y-3.5">
            {visibleNews.map((item, i) => (
              <li key={i} className="grid items-start gap-1 sm:grid-cols-[150px_1fr] sm:gap-6">
                <span className="flex items-center gap-2 pt-1 font-mono text-xs text-slate-500">
                  <span className="w-16 shrink-0">{item.date}</span>
                  <span className={`h-1.5 w-1.5 rounded-full ${NEWS_TAGS[item.tag].dot}`} aria-hidden="true"></span>
                  <span className="text-slate-500">{NEWS_TAGS[item.tag].label}</span>
                </span>
                <p className="text-[15px] leading-relaxed text-slate-700">{item.body}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* Publications */}
        <Section id="publications" title="Publications" aside={<A href={URL.scholar}>Google Scholar</A>}>
          <ul className="divide-y divide-slate-100">
            {publications.map(p => <PubRow key={p.title} pub={p} />)}
          </ul>
          <SubHeading className="mb-1 mt-8">Workshop papers</SubHeading>
          <ul className="divide-y divide-slate-100">
            {workshopPubs.map(p => <PubRow key={p.title} pub={p} />)}
          </ul>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Selected Projects" aside={<A href={URL.github}>GitHub</A>}>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((p, i) => <ProjectCard key={p.title} p={p} wide={i === 0} />)}
          </div>
          <SubHeading className="mb-3 mt-10">Earlier work</SubHeading>
          <ul className="divide-y divide-slate-100">
            {earlierWork.map(w => (
              <li key={w.title} className="py-3">
                <div className="text-sm">
                  <span className="font-semibold text-slate-900">{w.title}</span>
                  <span className="ml-2 font-mono text-xs text-slate-500">{w.year}</span>
                  <span className="block text-slate-600 sm:inline sm:before:content-['_·_']">{w.line}</span>
                  {w.links && (
                    <span className="mt-1.5 flex flex-wrap gap-1.5 sm:ml-2 sm:mt-0 sm:inline-flex sm:align-middle">
                      {w.links.map(l => <Pill key={l.label} href={l.url} context={w.title}>{l.label}</Pill>)}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* Experience and education */}
        <Section id="experience" title="Experience">
          <ul className="divide-y divide-slate-100">
            {experience.map(e => <ExperienceRow key={e.role + e.org} e={e} />)}
          </ul>
          <SubHeading className="mb-1 mt-8">Education</SubHeading>
          <ul className="divide-y divide-slate-100">
            {education.map(ed => (
              <li key={ed.degree} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <span className="pt-0.5 font-mono text-xs text-slate-500">{ed.date}</span>
                <div>
                  <p className="text-slate-900"><span className="font-semibold">{ed.degree}</span><span className="text-slate-400"> · </span><span className="font-semibold text-slate-900">{ed.school}</span></p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{ed.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* Awards, teaching, service, tools */}
        <Section id="more" title="Awards, Teaching & Service">
          <div className="grid gap-10 md:grid-cols-2">
            <ListBlock title="Awards & fellowships" rows={awards} />
            <div className="space-y-10">
              <ListBlock title="Teaching" rows={teaching} />
              <ListBlock title="Service" rows={service} />
            </div>
          </div>
          <SubHeading className="mb-3 mt-10">Tools I use</SubHeading>
          <div className="flex flex-wrap gap-1.5">
            {skills.map(s => (
              <span key={s} className="rounded-md bg-slate-100 px-2 py-1 font-mono text-xs text-slate-600">{s}</span>
            ))}
          </div>
        </Section>
      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-slate-600">
            <p>Reach me at <A href={URL.email}>chidakshravuru@gmail.com</A>.</p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin size={12} /> Round Rock, TX · Last updated Nov 2026
            </p>
          </div>
          <div className="flex gap-4 text-slate-500">
            {socials.filter(s => s.label !== 'CV').map(s => (
              <a key={s.label} href={s.href} {...newTab(s.href)} aria-label={s.label} title={s.label} className="-m-1.5 p-1.5 transition-colors hover:text-blue-700">
                <s.Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
