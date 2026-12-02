/**
 * "What is a Forward Deployed Engineer?" explainer, used by app/forward-deployed-engineer/page.tsx.
 * `en` is live; `ar` has the same shape and is ready for a later /ar/ release.
 * Facts about Kamal's work come only from data/work.ts and data/site.ts. Company descriptions are
 * paraphrased from their public job posts (Palantir, OpenAI, Anthropic) and kept general on purpose.
 */

export interface FdeLink {
  href: string;
  label: string;
}

export interface FdeContent {
  lang: "en" | "ar";
  dir: "ltr" | "rtl";
  back: string;
  breadcrumb: { home: string; page: string };
  label: string;
  title: string;
  /** The direct, quotable answer. The first paragraph is also the Article description. */
  definition: string[];
  /** Note on the name of the role (why "forward deployed", other titles). */
  nameNote: string;
  daily: { heading: string; intro: string; items: string[] };
  companies: { heading: string; intro: string; items: { name: string; text: string }[]; note: string };
  compare: {
    heading: string;
    intro: string;
    caption: string;
    /** First entry is the row header column label. */
    columns: string[];
    rows: { label: string; cells: string[] }[];
    note: string;
  };
  skills: { heading: string; intro: string; groups: { title: string; items: string[] }[] };
  when: { heading: string; intro: string; items: string[]; note: string };
  how: {
    heading: string;
    text: string;
    examples: { meta: string; title: string; text: string; link: FdeLink }[];
    more: { before: string; projects: FdeLink; between: string; about: FdeLink; after: string };
  };
  faq: { heading: string; items: { q: string; a: string }[] };
  cta: { heading: string; text: string; contact: string; cv: string };
}

const en: FdeContent = {
  lang: "en",
  dir: "ltr",
  back: "← Home",
  breadcrumb: { home: "Home", page: "Forward Deployed Engineer" },
  label: "Role explainer · Forward Deployed Engineer (FDE)",
  title: "What is a Forward Deployed Engineer?",
  definition: [
    "A Forward Deployed Engineer (FDE) is a software engineer who works directly with a customer, inside their systems and next to the people who use them, to build and deploy software that solves a real problem in production. FDEs write production code, but they are organised around one customer's outcome instead of one part of a product.",
    "They also carry what they learn back to the product team, so the next deployment needs less custom work.",
  ],
  nameNote:
    "\"Forward deployed\" means the engineer works close to where the software is used, at the customer's site or inside their tools, instead of far away in the product team. Palantir made the title well known. Companies also use names such as Forward Deployed Software Engineer, Forward Deployed AI Engineer, Deployment Engineer or Applied AI Engineer for similar work.",
  daily: {
    heading: "What does a forward deployed engineer do day to day?",
    intro: "The work changes with the customer and the stage of the project, but most days mix these tasks:",
    items: [
      "Talk to the people who will use the system: operators, managers, doctors, warehouse staff. Find the real problem, not only the one in the request.",
      "Scope the problem into something that can ship in weeks, and agree with the customer on what success looks like.",
      "Read and connect to the customer's existing systems: databases, ERPs, CRMs, internal APIs, payment gateways.",
      "Write production code: integrations, data pipelines, backend services, AI agents, small internal tools.",
      "Deploy where the customer works: their cloud, their servers, their devices, under their security rules.",
      "Watch what happens after launch, fix what breaks and measure whether the problem got smaller.",
      "Write down what repeats across customers and send it back to the product team as feedback or reusable code.",
    ],
  },
  companies: {
    heading: "How companies describe the role",
    intro: "Job posts differ in detail, but the companies that hire FDEs describe the same core idea:",
    items: [
      {
        name: "Palantir",
        text: "Palantir popularised the role. Its posts describe forward deployed engineers who work in small teams directly with customers and own the delivery of high-stakes projects, from understanding the customer's data and operations to running the solution in production.",
      },
      {
        name: "OpenAI",
        text: "OpenAI describes FDEs who lead deployments of its models with strategic customers and own discovery, technical scoping, system design, build and production rollout, working with the customer's engineering and domain teams.",
      },
      {
        name: "Anthropic",
        text: "Anthropic places FDEs in its Applied AI team. They embed with strategic customers and work inside customer systems to build production applications on Claude models.",
      },
    ],
    note: "Many other AI and software companies now hire for the same pattern.",
  },
  compare: {
    heading: "FDE vs backend engineer vs solutions engineer vs consultant",
    intro:
      "The roles overlap. A backend engineer can be close to the business, and a solutions engineer can write code. The difference is where the work is centred and how success is measured.",
    caption: "How a forward deployed engineer compares with three related roles",
    columns: ["", "Forward Deployed Engineer", "Backend Engineer", "Solutions Engineer", "Consultant"],
    rows: [
      {
        label: "Works mainly with",
        cells: [
          "The customer's users, operators and engineers, plus their own product team",
          "Their own product, engineering and data teams",
          "Prospects and the sales team",
          "The client's leadership and project teams",
        ],
      },
      {
        label: "What they ship",
        cells: [
          "Production code built for one customer's problem: integrations, pipelines, agents, tools",
          "Services, APIs and data models for the company's own product",
          "Demos, proofs of concept and technical answers that help close a deal",
          "Recommendations, plans and process changes. Code only sometimes",
        ],
      },
      {
        label: "Where the work happens",
        cells: [
          "Inside the customer's environment: on site, or in their systems and tools",
          "In the company's own codebase and infrastructure",
          "In sales calls and demo environments, mostly before the sale",
          "In workshops and meetings at the client, often handed off to others to build",
        ],
      },
      {
        label: "Success is measured by",
        cells: [
          "The system running in production and the customer's problem getting smaller",
          "Product quality, reliability and delivery speed",
          "Technical wins and closed deals",
          "Client satisfaction and delivered advice or projects",
        ],
      },
    ],
    note: "A short way to put it: a solutions engineer shows that it can work, a consultant explains what should change, and a forward deployed engineer builds it and stays until it works.",
  },
  skills: {
    heading: "Skills that matter for a forward deployed engineer",
    intro: "You need to build, and you need to listen before you choose a solution.",
    groups: [
      {
        title: "Technical",
        items: [
          "Solid backend engineering: APIs, databases, data modelling and performance.",
          "Integration work: connecting to old systems, third-party APIs, payment gateways and messy data.",
          "Enough front-end skill to ship a working screen or internal tool when one is needed.",
          "Deployment and operations: Docker, CI/CD, logs, monitoring, and working inside someone else's security rules.",
          "For AI roles: LLM APIs, tool calling, retrieval (RAG), evaluation, and handling cost and latency in production.",
        ],
      },
      {
        title: "People",
        items: [
          "Asking good questions and listening to the answer, including what people do not say.",
          "Explaining technical trade-offs in plain words to non-engineers.",
          "Scoping: turning a vague request into something small that can ship.",
          "Ownership after launch. The job is the outcome, not the ticket.",
          "Calm judgement when priorities change or something breaks in front of the customer.",
        ],
      },
    ],
  },
  when: {
    heading: "When does a company need forward deployed engineers?",
    intro: "FDEs make sense when the gap between the product and the customer's reality is too wide to close with documentation and a support ticket. Common signs:",
    items: [
      "The product only creates value once it is connected to the customer's own data and systems.",
      "Each large customer has different workflows, legacy tools or rules, so a generic setup does not fit.",
      "Pilots and proofs of concept work, but few of them reach production.",
      "The company sells AI products that need real data, tool access and evaluation before anyone trusts them.",
      "Customers are in regulated or sensitive fields such as healthcare, finance or government, where deployment needs care.",
    ],
    note: "The trade-off is cost and scale: FDE work is expensive per customer, so companies usually use it for large accounts or for new markets where they still need to learn what to build.",
  },
  how: {
    heading: "How I work as a forward deployed engineer",
    text:
      "I worked in a warehouse before I wrote production code, so I start where the work happens. I sit with the business first: owners, cashiers, warehouse staff, doctors. Then I build what fits, deploy it where they use it, and stay after launch until it works. Three examples from my own work:",
    examples: [
      {
        meta: "Healthcare client · Saudi Arabia · 2026",
        title: "An AI agent that writes up doctor consultations",
        text:
          "Doctors spent about 30 minutes documenting each video consultation. I built an agent that transcribes the consultation live with the OpenAI Realtime API, drafts the medical report and writes it into the clinic's system with tool calls. Documentation dropped from about 30 minutes to under 10.",
        link: { href: "/#work", label: "Read the case study" },
      },
      {
        meta: "Freelance · 2019 to now",
        title: "Custom ERPs for 10+ companies, built with the owners",
        text:
          "Shipping, warehouses, stock transfers, accounting and manufacturing, where off-the-shelf software did not fit. I sat with owners and operations teams, mapped how the work actually runs, and took each system from requirements to production.",
        link: { href: "/projects/", label: "See projects" },
      },
      {
        meta: "E2E County · 2025 to 2026",
        title: "A Zend to Laravel migration without stopping the business",
        text:
          "A 10-year-old Zend Framework 1 system with 30+ modules and 650+ tables, still in daily use. I led the move to Laravel over 6 months with 100% data integrity, and built an AI-assisted test pipeline for 1,600+ endpoints that cut test-writing time by 90%.",
        link: { href: "/about/", label: "Read my background" },
      },
    ],
    more: {
      before: "More in ",
      projects: { href: "/projects/", label: "projects and case studies" },
      between: " and in ",
      about: { href: "/about/", label: "my story and experience" },
      after: ".",
    },
  },
  faq: {
    heading: "Forward deployed engineer: frequently asked questions",
    items: [
      {
        q: "Is a forward deployed engineer a software engineer?",
        a: "Yes. An FDE writes and ships production code, usually with the same hiring bar as other engineers. The difference is the focus: the work is organised around one customer's problem and environment, not one part of the company's product.",
      },
      {
        q: "How is an FDE different from a solutions engineer?",
        a: "A solutions engineer mostly works before the sale, with demos and proofs of concept that show the product can work. An FDE mostly works after the customer commits, building and deploying the real system and owning whether it works in production.",
      },
      {
        q: "Do forward deployed engineers travel?",
        a: "It depends on the company and the customer. Some FDE roles involve regular time at customer sites, others are mostly remote and work inside the customer's tools and channels. Job posts usually state the expected travel.",
      },
      {
        q: "What background do forward deployed engineers come from?",
        a: "Most come from software engineering, often backend, full-stack or data engineering, with experience working directly with users or clients. Some come from startups, consulting or technical support. For AI-focused FDE roles, experience building with LLMs in production helps.",
      },
      {
        q: "Why are AI companies hiring forward deployed engineers?",
        a: "AI systems only become useful once they are connected to a customer's data, tools and workflows, and tested on real cases. That work is hard to do from a distance, so companies such as OpenAI and Anthropic put engineers next to their customers to get deployments into production.",
      },
      {
        q: "Is Kamal Sroor a forward deployed engineer?",
        a: "Kamal Sroor is a Senior Backend and Forward Deployed Engineer based in Cairo with 7+ years of production work for companies in Egypt and Saudi Arabia. He has built custom ERPs with the owners of 10+ companies and an AI agent that cut a Saudi healthcare client's consultation write-ups from about 30 minutes to under 10.",
      },
    ],
  },
  cta: {
    heading: "Need a forward deployed engineer?",
    text: "I am open to full-time Forward Deployed Engineer and Senior Backend roles, remote or in Saudi Arabia, the UAE or Qatar, and I can start about 15 days after an offer.",
    contact: "Contact me",
    cv: "Download CV",
  },
};

const ar: FdeContent = {
  lang: "ar",
  dir: "rtl",
  back: "→ الرئيسية",
  breadcrumb: { home: "الرئيسية", page: "مهندس النشر الأمامي (Forward Deployed Engineer)" },
  label: "شرح الدور · Forward Deployed Engineer (FDE)",
  title: "ما هو مهندس النشر الأمامي (Forward Deployed Engineer)؟",
  definition: [
    "مهندس النشر الأمامي (Forward Deployed Engineer أو FDE) هو مهندس برمجيات يعمل مباشرة مع العميل، داخل أنظمته وبجوار الأشخاص الذين يستخدمونها، ليبني ويشغّل برنامجًا يحل مشكلة حقيقية في بيئة الإنتاج. يكتب الـFDE كودًا يعمل في الإنتاج، لكن عمله يدور حول نتيجة عميل واحد، لا حول جزء واحد من المنتج.",
    "وهو أيضًا ينقل ما يتعلمه من الميدان إلى فريق المنتج، حتى يحتاج التطبيق التالي إلى عمل مخصص أقل.",
  ],
  nameNote:
    "كلمة \"Forward Deployed\" تعني أن المهندس يعمل قريبًا من مكان استخدام البرنامج، في موقع العميل أو داخل أدواته، بدلًا من العمل بعيدًا داخل فريق المنتج. لذلك يُترجم المسمى عادة إلى \"مهندس النشر الأمامي\"، ومعناه العملي: المهندس الذي يعمل لدى العميل. اشتهر المسمى عن طريق Palantir، وتستخدم الشركات أسماء قريبة لعمل مشابه مثل Forward Deployed Software Engineer وForward Deployed AI Engineer وDeployment Engineer وApplied AI Engineer.",
  daily: {
    heading: "ماذا يفعل مهندس النشر الأمامي في يومه؟",
    intro: "يختلف العمل حسب العميل ومرحلة المشروع، لكن أغلب الأيام تجمع بين هذه المهام:",
    items: [
      "التحدث مع من سيستخدمون النظام: المشغلين والمديرين والأطباء وموظفي المستودعات، والوصول إلى المشكلة الحقيقية، لا المشكلة المكتوبة في الطلب فقط.",
      "تحديد نطاق المشكلة في شيء يمكن تسليمه خلال أسابيع، والاتفاق مع العميل على معنى النجاح.",
      "فهم أنظمة العميل الحالية والربط معها: قواعد البيانات وأنظمة ERP وCRM والـAPIs الداخلية وبوابات الدفع.",
      "كتابة كود للإنتاج: تكاملات ومسارات بيانات وخدمات Backend ووكلاء ذكاء اصطناعي (AI agents) وأدوات داخلية صغيرة.",
      "النشر في المكان الذي يعمل فيه العميل: سحابته أو خوادمه أو أجهزته، ووفق قواعد الأمان الخاصة به.",
      "متابعة ما يحدث بعد الإطلاق، وإصلاح ما يتعطل، وقياس هل صغرت المشكلة فعلًا.",
      "توثيق ما يتكرر بين العملاء وإرساله إلى فريق المنتج كملاحظات أو ككود قابل لإعادة الاستخدام.",
    ],
  },
  companies: {
    heading: "كيف تصف الشركات هذا الدور",
    intro: "تختلف إعلانات الوظائف في التفاصيل، لكن الشركات التي توظف FDE تصف الفكرة نفسها:",
    items: [
      {
        name: "Palantir",
        text: "Palantir هي من نشرت هذا الدور. تصف إعلاناتها مهندسين يعملون في فرق صغيرة مع العملاء مباشرة ويتحملون مسؤولية تسليم مشاريع مهمة، من فهم بيانات العميل وطريقة عمله حتى تشغيل الحل في الإنتاج.",
      },
      {
        name: "OpenAI",
        text: "تصف OpenAI مهندسي FDE بأنهم يقودون نشر نماذجها لدى عملاء استراتيجيين، ويتولون الاستكشاف وتحديد النطاق التقني وتصميم النظام والبناء والإطلاق في الإنتاج، بالتعاون مع فرق العميل الهندسية والمتخصصة.",
      },
      {
        name: "Anthropic",
        text: "تضع Anthropic مهندسي FDE ضمن فريق Applied AI. يعملون مع عملاء استراتيجيين وداخل أنظمتهم لبناء تطبيقات إنتاجية على نماذج Claude.",
      },
    ],
    note: "وتوظف اليوم شركات ذكاء اصطناعي وبرمجيات كثيرة بالنمط نفسه.",
  },
  compare: {
    heading: "الفرق بين مهندس النشر الأمامي ومهندس الـBackend ومهندس الحلول والمستشار",
    intro:
      "هذه الأدوار متداخلة. مهندس الـBackend قد يكون قريبًا من البيزنس، ومهندس الحلول قد يكتب كودًا. الفرق في مركز العمل وطريقة قياس النجاح.",
    caption: "مقارنة مهندس النشر الأمامي بثلاثة أدوار قريبة منه",
    columns: ["", "مهندس النشر الأمامي (FDE)", "مهندس Backend", "مهندس حلول (Solutions Engineer)", "مستشار (Consultant)"],
    rows: [
      {
        label: "يعمل أساسًا مع",
        cells: [
          "مستخدمي العميل ومشغليه ومهندسيه، إضافة إلى فريق المنتج في شركته",
          "فرق المنتج والهندسة والبيانات داخل شركته",
          "العملاء المحتملين وفريق المبيعات",
          "إدارة العميل وفرق المشاريع لديه",
        ],
      },
      {
        label: "ماذا يسلّم",
        cells: [
          "كود إنتاجي مبني لمشكلة عميل محدد: تكاملات ومسارات بيانات ووكلاء وأدوات",
          "خدمات وAPIs ونماذج بيانات لمنتج الشركة نفسها",
          "عروض تجريبية ونماذج إثبات مفهوم وإجابات تقنية تساعد على إتمام الصفقة",
          "توصيات وخطط وتغييرات في الإجراءات، والكود أحيانًا فقط",
        ],
      },
      {
        label: "أين يحدث العمل",
        cells: [
          "داخل بيئة العميل: في موقعه أو داخل أنظمته وأدواته",
          "داخل كود الشركة وبنيتها التحتية",
          "في اجتماعات المبيعات وبيئات العرض، غالبًا قبل البيع",
          "في ورش العمل والاجتماعات لدى العميل، وغالبًا يُسلَّم التنفيذ لآخرين",
        ],
      },
      {
        label: "يُقاس النجاح بـ",
        cells: [
          "تشغيل النظام في الإنتاج وتراجع مشكلة العميل فعلًا",
          "جودة المنتج واستقراره وسرعة التسليم",
          "الفوز التقني وإغلاق الصفقات",
          "رضا العميل وتسليم الاستشارة أو المشروع",
        ],
      },
    ],
    note: "باختصار: مهندس الحلول يثبت أن الفكرة ممكنة، والمستشار يشرح ما يجب أن يتغير، ومهندس النشر الأمامي يبنيها ويبقى حتى تعمل.",
  },
  skills: {
    heading: "المهارات المهمة لمهندس النشر الأمامي",
    intro: "تحتاج أن تعرف كيف تبني، وأن تعرف كيف تسمع وتفهم المشكلة قبل أن تختار لها حلًا.",
    groups: [
      {
        title: "مهارات تقنية",
        items: [
          "أساس قوي في هندسة الـBackend: الـAPIs وقواعد البيانات ونمذجة البيانات والأداء.",
          "أعمال التكامل: الربط مع الأنظمة القديمة والـAPIs الخارجية وبوابات الدفع والبيانات غير المرتبة.",
          "مهارة كافية في الواجهة الأمامية لتسليم شاشة أو أداة داخلية تعمل عند الحاجة.",
          "النشر والتشغيل: Docker وCI/CD والسجلات والمراقبة، والعمل وفق قواعد الأمان لدى جهة أخرى.",
          "لأدوار الذكاء الاصطناعي: واجهات نماذج اللغة (LLM APIs) واستدعاء الأدوات (tool calling) والاسترجاع (RAG) والتقييم، وضبط التكلفة وزمن الاستجابة في الإنتاج.",
        ],
      },
      {
        title: "مهارات التعامل مع الناس",
        items: [
          "طرح أسئلة جيدة والاستماع إلى الإجابة، بما في ذلك ما لا يقوله الناس صراحة.",
          "شرح الموازنات التقنية بكلمات بسيطة لغير المهندسين.",
          "تحديد النطاق: تحويل طلب غامض إلى شيء صغير يمكن تسليمه.",
          "تحمّل المسؤولية بعد الإطلاق، فالمطلوب هو النتيجة وليس إغلاق التذكرة.",
          "الهدوء وحسن التقدير عندما تتغير الأولويات أو يتعطل شيء أمام العميل.",
        ],
      },
    ],
  },
  when: {
    heading: "متى تحتاج الشركة إلى مهندسي النشر الأمامي؟",
    intro: "يكون هذا الدور مناسبًا عندما تكون الفجوة بين المنتج وواقع العميل أكبر من أن تُسد بالتوثيق وتذاكر الدعم. ومن العلامات الشائعة:",
    items: [
      "المنتج لا يحقق قيمة إلا بعد ربطه ببيانات العميل وأنظمته.",
      "لكل عميل كبير إجراءات وأدوات قديمة وقواعد مختلفة، فلا يناسبه إعداد عام.",
      "التجارب ونماذج إثبات المفهوم تنجح، لكن القليل منها يصل إلى الإنتاج.",
      "الشركة تبيع منتجات ذكاء اصطناعي تحتاج بيانات حقيقية وصلاحيات على الأدوات وتقييمًا قبل أن يثق بها أحد.",
      "العملاء في قطاعات حساسة أو منظمة مثل الرعاية الصحية والمالية والقطاع الحكومي، حيث يحتاج النشر إلى عناية.",
    ],
    note: "المقابل هو التكلفة وصعوبة التوسع: عمل الـFDE مكلف لكل عميل، لذلك تستخدمه الشركات عادة مع الحسابات الكبيرة أو في الأسواق الجديدة التي ما زالت تتعلم فيها ماذا تبني.",
  },
  how: {
    heading: "كيف أعمل كمهندس نشر أمامي",
    text:
      "عملت في مستودع قبل أن أكتب كودًا للإنتاج، لذلك أبدأ من المكان الذي يحدث فيه العمل. أجلس مع أصحاب العمل أولًا: الملاك والكاشير وموظفي المستودعات والأطباء. ثم أبني ما يناسبهم، وأنشره حيث يستخدمونه، وأبقى بعد الإطلاق حتى يعمل. ثلاثة أمثلة من عملي:",
    examples: [
      {
        meta: "عميل في القطاع الصحي · السعودية · 2026",
        title: "وكيل ذكاء اصطناعي يكتب تقارير استشارات الأطباء",
        text:
          "كان الأطباء يقضون نحو 30 دقيقة في توثيق كل استشارة فيديو. بنيت وكيلًا يفرّغ الاستشارة مباشرة باستخدام OpenAI Realtime API، ويكتب مسودة التقرير الطبي، ويسجّلها في نظام العيادة عبر استدعاء الأدوات. انخفض وقت التوثيق من نحو 30 دقيقة إلى أقل من 10.",
        link: { href: "/#work", label: "اقرأ دراسة الحالة" },
      },
      {
        meta: "عمل حر · من 2019 حتى الآن",
        title: "أنظمة ERP مخصصة لأكثر من 10 شركات، بُنيت مع أصحابها",
        text:
          "الشحن والمستودعات وتحويلات المخزون والمحاسبة والتصنيع، في أعمال لم تناسبها البرامج الجاهزة. جلست مع الملاك وفرق التشغيل، ورسمت كيف يسير العمل فعلًا، وأوصلت كل نظام من المتطلبات إلى الإنتاج.",
        link: { href: "/projects/", label: "شاهد المشاريع" },
      },
      {
        meta: "E2E County · من 2025 إلى 2026",
        title: "ترحيل من Zend إلى Laravel دون إيقاف العمل",
        text:
          "نظام مبني على Zend Framework 1 عمره 10 سنوات، فيه أكثر من 30 وحدة و650 جدولًا، وما زال يُستخدم يوميًا. قدت الانتقال إلى Laravel خلال 6 أشهر مع سلامة البيانات بنسبة 100%، وبنيت مسار اختبارات بمساعدة الذكاء الاصطناعي يغطي أكثر من 1,600 endpoint وخفّض وقت كتابة الاختبارات بنسبة 90%.",
        link: { href: "/about/", label: "اقرأ خلفيتي" },
      },
    ],
    more: {
      before: "المزيد في ",
      projects: { href: "/projects/", label: "المشاريع ودراسات الحالة" },
      between: " وفي ",
      about: { href: "/about/", label: "قصتي وخبرتي" },
      after: ".",
    },
  },
  faq: {
    heading: "مهندس النشر الأمامي: أسئلة شائعة",
    items: [
      {
        q: "هل مهندس النشر الأمامي مهندس برمجيات؟",
        a: "نعم. يكتب الـFDE كودًا ويطلقه في الإنتاج، وغالبًا بمعايير التوظيف نفسها المطبقة على بقية المهندسين. الفرق في التركيز: عمله يدور حول مشكلة عميل واحد وبيئته، لا حول جزء واحد من منتج الشركة.",
      },
      {
        q: "ما الفرق بين مهندس النشر الأمامي ومهندس الحلول (Solutions Engineer)؟",
        a: "مهندس الحلول يعمل غالبًا قبل البيع، من خلال العروض التجريبية ونماذج إثبات المفهوم التي تُظهر أن المنتج يمكن أن ينجح. أما الـFDE فيعمل غالبًا بعد التزام العميل، فيبني النظام الحقيقي وينشره ويتحمل مسؤولية عمله في الإنتاج.",
      },
      {
        q: "هل يسافر مهندسو النشر الأمامي؟",
        a: "يعتمد ذلك على الشركة والعميل. بعض الوظائف تتطلب وقتًا منتظمًا في موقع العميل، وبعضها عن بُعد في الغالب مع العمل داخل أدوات العميل وقنوات تواصله. وعادة يذكر إعلان الوظيفة حجم السفر المتوقع.",
      },
      {
        q: "من أي خلفية يأتي مهندسو النشر الأمامي؟",
        a: "أغلبهم من هندسة البرمجيات، وغالبًا من الـBackend أو الـFull-stack أو هندسة البيانات، مع خبرة في العمل المباشر مع المستخدمين أو العملاء. وبعضهم يأتي من الشركات الناشئة أو الاستشارات أو الدعم التقني. وفي أدوار الذكاء الاصطناعي تفيد الخبرة في بناء أنظمة تعتمد على نماذج اللغة في الإنتاج.",
      },
      {
        q: "لماذا توظف شركات الذكاء الاصطناعي مهندسي النشر الأمامي؟",
        a: "لا تصبح أنظمة الذكاء الاصطناعي مفيدة إلا بعد ربطها ببيانات العميل وأدواته وطريقة عمله واختبارها على حالات حقيقية. وهذا عمل صعب من بعيد، لذلك تضع شركات مثل OpenAI وAnthropic مهندسين بجوار عملائها لإيصال التطبيقات إلى الإنتاج.",
      },
      {
        q: "هل كمال سرور مهندس نشر أمامي؟",
        a: "كمال سرور مهندس Senior Backend وForward Deployed Engineer مقيم في القاهرة، ولديه أكثر من 7 سنوات من العمل في الإنتاج لشركات في مصر والسعودية. بنى أنظمة ERP مخصصة مع أصحاب أكثر من 10 شركات، ووكيل ذكاء اصطناعي خفّض وقت كتابة تقارير الاستشارات لدى عميل في القطاع الصحي السعودي من نحو 30 دقيقة إلى أقل من 10.",
      },
    ],
  },
  cta: {
    heading: "تبحث عن مهندس نشر أمامي؟",
    text: "أنا متاح لوظائف Forward Deployed Engineer وSenior Backend بدوام كامل، عن بُعد أو في السعودية أو الإمارات أو قطر، ويمكنني البدء بعد نحو 15 يومًا من العرض.",
    contact: "تواصل معي",
    cv: "تحميل السيرة الذاتية",
  },
};

export const fde = { en, ar } satisfies Record<"en" | "ar", FdeContent>;

/** First publication date of the page (ISO). */
export const FDE_PUBLISHED = "2026-12-02";
