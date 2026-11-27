/**
 * FinSmart Financial Education Learning Modules
 * 10 comprehensive, GeeksforGeeks-style deep-dive guides featuring:
 * - Structured multi-section explanations, formulas, comparison tables & callouts
 * - Real-world Indian Rupee (₹) case studies
 * - Expanded essential vocabulary & actionable steps
 * - Verified external articles & official regulatory guides (GeeksforGeeks, RBI, SEBI, AMFI, IRDAI, Zerodha Varsity, Income Tax India, Khan Academy)
 * - Multi-question interactive comprehension checks
 */

export const LEARN_TOPICS = [
  {
    id: 'budgeting',
    title: 'Budgeting & Expense Tracking',
    icon: 'wallet',
    category: 'saving',
    categoryName: 'Saving & Budgeting',
    level: 'Beginner',
    readTime: '7 min read',
    relatedCalcLabel: 'Open 50/30/20 Budget Planner',
    summary: 'Master monthly cash flow, eliminate silent money leaks, compare budgeting frameworks, and automate wealth-building with the 50/30/20 rule.',
    learningObjectives: [
      'Separate fixed needs, discretionary wants, and non-negotiable savings using the 50/30/20 framework.',
      'Compare Zero-Based Budgeting, Pay-Yourself-First, and Envelope systems to pick one that fits your lifestyle.',
      'Calculate your monthly Savings Rate and spot silent UPI/subscription money leaks.'
    ],
    description: `Budgeting isn't about restricting your life; it's about giving every rupee an intentional assignment before it leaves your account. Most people practice "reverse budgeting"—spending freely all month and hoping something remains on the 30th. Data from FinSmart's young-adult research shows that without structured tracking, small recurring UPI outflows (food delivery, ride-hailing, OTT bundles) quietly consume 20–35% of take-home income.`,
    sections: [
      {
        heading: '1. The Core Cash-Flow Equation & Savings Rate',
        paragraphs: [
          'Traditional spending follows: Income − Expenses = Savings. Wealth builders flip this formula to: Income − Savings = Expenses. By automating savings on salary day, your lifestyle naturally adapts to the remaining balance.',
          'Track your Savings Rate every month to measure progress independently of salary size. Even on an entry-level income, sustaining a 20%+ savings rate builds lifelong financial momentum.'
        ],
        formula: {
          label: 'Monthly Savings Rate Formula',
          expression: 'Savings Rate (%) = (Monthly Savings + Debt Principal Prepayment + Investments) ÷ Net Take-Home Pay × 100',
          example: 'On ₹50,000 net pay, saving ₹12,500 yields a 25% Savings Rate.'
        }
      },
      {
        heading: '2. Comparing Popular Budgeting Frameworks',
        paragraphs: [
          'Different income patterns require different budgeting tools. Fixed-salary earners often thrive with percentage buckets, while freelancers or students with variable cash flow benefit from zero-based allocation.'
        ],
        comparisonTable: {
          headers: ['Framework', 'How It Works', 'Best Suited For', 'Watch Out For'],
          rows: [
            ['50 / 30 / 20 Rule', '50% Needs, 30% Wants, 20% Savings & Debt', 'Salaried beginners wanting simplicity', 'High-rent metro cities where needs exceed 50% (adjust to 60/20/20)'],
            ['Zero-Based Budget', 'Income minus all planned categories = ₹0', 'Detail-oriented planners & irregular earners', 'Takes 20–30 min weekly reconciliation'],
            ['Pay-Yourself-First', 'Auto-transfer 20–30% on payday; spend the rest freely', 'Busy professionals who dislike line-item logs', 'Must avoid using credit cards to bypass limits'],
            ['2-Account Split', 'Account A for bills/UPI; Account B for savings', 'Students & young adults curbing impulse UPI spends', 'Requires keeping Account B debit card/UPI disabled']
          ]
        },
        callout: {
          type: 'tip',
          title: 'Metro City Adjustment',
          text: 'If rent and commute in Bengaluru, Mumbai, or Pune push your Needs to 58–60%, trim Wants to 20% rather than cutting your 20% Savings target.'
        }
      },
      {
        heading: '3. The 3-Step Digital Expense Audit (Indian Context)',
        paragraphs: [
          'Frictionless UPI payments remove the psychological "pain of paying" that cash once provided. A quick 15-minute audit each Sunday restores awareness without feeling restrictive.'
        ],
        bullets: [
          { title: 'Step 1 — Export 90 Days of Statements', detail: 'Download bank and credit card CSV/PDF statements and tag every outflow as Need, Want, or Wealth.' },
          { title: 'Step 2 — Hunt Zombie Subscriptions', detail: 'Cancel unused OTT trials, cloud storage tiers, gym memberships, and micro-EMI auto-debits.' },
          { title: 'Step 3 — Apply the 24-Hour Cooling Rule', detail: 'Wait 24 hours before any discretionary online order above ₹2,000; ~60% of impulse urges vanish overnight.' }
        ]
      }
    ],
    example: {
      scenario: 'Applying the 50/30/20 Rule on a ₹60,000 monthly take-home salary:',
      breakdown: [
        { label: '50% Needs (₹30,000)', detail: 'House rent (₹18,000), groceries (₹7,000), electricity & broadband (₹3,000), metro/fuel commute (₹2,000).' },
        { label: '30% Wants (₹18,000)', detail: 'Weekend dining, movies, OTT subscriptions, shopping, travel sinking fund, hobbies.' },
        { label: '20% Savings & Wealth (₹12,000)', detail: '₹8,000 automated SIP in an equity index fund + ₹4,000 into emergency cash reserves.' }
      ]
    },
    keyTerms: [
      { term: 'Net Take-Home Pay', definition: 'Actual salary credited to your bank account after subtracting income tax (TDS), EPF, and professional tax.' },
      { term: 'Cash Flow', definition: 'The net balance of money flowing into your bank account versus flowing out over a billing cycle.' },
      { term: 'Fixed vs Variable Expenses', definition: 'Fixed costs (rent, loan EMIs, insurance) stay constant monthly; variable costs (dining, shopping, fuel) fluctuate with choices.' },
      { term: 'Zero-Based Budgeting', definition: 'Assigning every rupee of monthly income to expenses, savings, or debt so unallocated cash equals zero.' },
      { term: 'Lifestyle Creep', definition: 'The tendency for discretionary spending to rise automatically with every salary hike, leaving savings unchanged.' }
    ],
    practicalTips: [
      'Schedule automated SIPs and RD debits for the 2nd or 3rd of each month right after salary credit.',
      'Maintain a dedicated "UPI Daily Spend" account loaded weekly with your Wants allowance so your rent and savings remain untouched.',
      'Save at least 50% of every future annual bonus or increment to beat lifestyle inflation.',
      'Review your top 3 expense categories once a month rather than obsessing over every ₹20 chai.'
    ],
    resources: [
      {
        title: 'RBI Financial Education — Household Budgeting & Diaries',
        source: 'Reserve Bank of India (RBI)',
        url: 'https://www.rbi.org.in/financialeducation/',
        type: 'Official Guide',
        description: 'Official RBI financial literacy manuals, pictorial posters, and printable household budget diaries.'
      },
      {
        title: 'Budgeting & Saving Interactive Curriculum',
        source: 'Khan Academy',
        url: 'https://www.khanacademy.org/college-careers-more/financial-literacy',
        type: 'Course Module',
        description: 'Step-by-step video lessons and practice checks on needs vs. wants, budgeting, and paying yourself first.'
      },
      {
        title: 'National Centre for Financial Education (NCFE) Portal',
        source: 'NCFE India',
        url: 'https://www.ncfe.org.in/',
        type: 'Official Portal',
        description: 'Joint financial literacy initiative by RBI, SEBI, IRDAI, and PFRDA with youth money-management handbooks.'
      },
      {
        title: 'Inflation: Meaning, Causes & Purchasing Power Impact',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/what-is-inflation-definition-causes-examples/',
        type: 'Article',
        description: 'Understand why untracked cash loses purchasing power over time and why budgets must adapt to rising prices.'
      }
    ],
    miniQuiz: {
      question: 'Under the 50/30/20 budgeting rule, what percentage of your net monthly income should ideally be directed toward savings, debt prepayments, or investments?',
      options: [
        'At least 20%',
        'Exactly 50%',
        'Whatever small amount remains on the 30th of the month',
        '0% until you turn 40'
      ],
      correctIndex: 0,
      explanation: 'The 50/30/20 rule recommends setting aside at least 20% of net take-home pay for savings, emergency buffers, and long-term investments.'
    },
    bonusQuestions: [
      {
        question: 'Which budgeting habit best prevents "lifestyle creep" when you receive a 15% annual salary raise?',
        options: [
          'Increasing rent and EMI commitments immediately by 15%',
          'Redirecting at least half of the raise into automated savings/SIPs before upgrading lifestyle',
          'Converting all salary into credit card EMIs',
          'Stopping expense tracking completely once income crosses ₹50,000'
        ],
        correctIndex: 1,
        explanation: 'Banking at least 50% of every raise boosts your savings rate effortlessly while still letting you enjoy part of your higher income.'
      }
    ]
  },
  {
    id: 'saving',
    title: 'Smart Saving & Cash Reserves',
    icon: 'piggy-bank',
    category: 'saving',
    categoryName: 'Saving & Budgeting',
    level: 'Beginner',
    readTime: '7 min read',
    relatedCalcLabel: 'Open Savings & Surplus Forecaster',
    summary: 'Beat idle-cash erosion from inflation, master sinking funds for predictable big bills, and compare FDs, RDs, PPF, and sweep-in accounts.',
    learningObjectives: [
      'Compute the Real Rate of Return after factoring in inflation and income tax.',
      'Build dedicated Sinking Funds for lumpy annual expenses (insurance, travel, tuition, gadgets).',
      'Choose the right short-term and sovereign savings instrument among Savings Accounts, Flexi FDs, RDs, NSC, and EPF/PPF.'
    ],
    description: `Saving money builds the bedrock of financial resilience, yet where you park your savings matters just as much as how much you save. Leaving ₹3–5 Lakhs sitting idle in a 2.5%–3% regular savings account while consumer inflation runs at 5–6% guarantees a negative real return—your rupees silently lose purchasing power every year. Smart savers separate instant transactional cash from yield-bearing short-term reserves and goal-linked sinking funds.`,
    sections: [
      {
        heading: '1. Nominal Return vs. Real Rate of Return',
        paragraphs: [
          'Banks advertise nominal interest rates (for example, 3% on savings accounts or 7% on a Fixed Deposit). However, inflation shrinks what each rupee buys, and bank interest above exemption limits is taxed at your income slab.',
          'Always evaluate your after-tax real return so you know whether your parked cash is genuinely growing or slowly eroding.'
        ],
        formula: {
          label: 'Approximate Real Return Formula',
          expression: 'Real Rate of Return ≈ Post-Tax Nominal Interest Rate − Annual Inflation Rate',
          example: 'A 3.0% savings account during 5.5% inflation yields ≈ −2.5% real return per year.'
        }
      },
      {
        heading: '2. Comparing Safe Savings Instruments in India',
        paragraphs: [
          'Match the instrument to when you will actually spend the money. Keep daily bills liquid, use recurring or sweep-in deposits for 6–36 month goals, and reserve sovereign schemes for long-term stability.'
        ],
        comparisonTable: {
          headers: ['Instrument', 'Typical Liquidity', 'Risk Profile', 'Ideal Use Case'],
          rows: [
            ['Basic Savings Account', 'Instant (UPI / ATM)', 'DICGC insured up to ₹5L/bank', '1 month of routine bills & daily cash flow'],
            ['Sweep-in / Auto-Flexi FD', 'Instant via linked savings', 'Low (Bank deposit)', 'Idle buffers needing FD rates without lock-in friction'],
            ['Recurring Deposit (RD)', 'Fixed tenure (6m–10y)', 'Low (Guaranteed rate)', 'Monthly Sinking Funds for known annual/2-year goals'],
            ['NSC / Post Office Schemes', '5-year lock-in (sovereign)', 'Sovereign backed', 'Conservative medium-term tax-aware reserves'],
            ['EPF / VPF / PPF', 'Long lock-in (retirement/15y)', 'Sovereign EEE tax status', 'Core fixed-income retirement debt allocation']
          ]
        },
        callout: {
          type: 'rule',
          title: 'DICGC ₹5 Lakh Protection Rule',
          text: 'Under RBI’s Deposit Insurance and Credit Guarantee Corporation (DICGC), bank deposits (principal + interest) are insured up to ₹5,00,000 per depositor per bank.'
        }
      },
      {
        heading: '3. The Sinking Fund Method for Lumpy Expenses',
        paragraphs: [
          'Most "unexpected" budget crises aren’t emergencies at all—car servicing, festive gifts, annual health insurance premiums, and college semester fees happen on predictable dates every year. Sinking funds convert annual shocks into tiny monthly transfers.'
        ],
        bullets: [
          { title: 'List Annual Lumpy Bills', detail: 'Sum up insurance renewals, festive travel, gadget upgrades, and annual memberships.' },
          { title: 'Divide by 12 Months', detail: 'Treat 1/12th of that total as a fixed monthly recurring deposit or dedicated sub-wallet.' },
          { title: 'Spend Guilt-Free When Due', detail: 'When the renewal invoice arrives, the cash is already waiting—no credit card debt needed.' }
        ]
      }
    ],
    example: {
      scenario: 'Saving for an annual vehicle insurance & holiday expense using Sinking Funds:',
      breakdown: [
        { label: 'The Anticipated Goal', detail: 'You need ₹36,000 next December: ₹14,000 for vehicle insurance renewal + ₹22,000 for family travel.' },
        { label: 'The Sinking Fund Habit', detail: 'Auto-transfer ₹3,000/month on salary day into a 12-month Recurring Deposit (RD) or Flexi FD at ~6.75% p.a.' },
        { label: 'The Outcome', detail: 'Maturity gives ~₹37,330—covering the entire ₹36,000 expense with zero budget shock plus ~₹1,330 in interest.' }
      ]
    },
    keyTerms: [
      { term: 'Sinking Fund', definition: 'A dedicated savings bucket funded incrementally every month for a known, upcoming lump-sum expense.' },
      { term: 'Liquidity', definition: 'How quickly and cheaply an asset converts into usable bank cash without losing principal value.' },
      { term: 'Real Rate of Return', definition: 'Interest earned after subtracting inflation (and taxes), reflecting true gain in purchasing power.' },
      { term: 'Sweep-in (Auto-Flexi) FD', definition: 'A linked savings facility where idle cash above a threshold sweeps into higher-interest FD units automatically.' },
      { term: 'DICGC Deposit Insurance', definition: 'RBI subsidiary guaranteeing up to ₹5 Lakhs per depositor per bank across savings, FD, and RD balances.' }
    ],
    practicalTips: [
      'Keep two bank accounts: a Salary/Bills account and a locked-down Savings/Reserve account to prevent accidental UPI spending.',
      'Enable Auto-Sweep (Flexi FD) on your reserve savings account if your bank offers it without steep premature withdrawal penalties.',
      'Remember Section 80TTA/80TTB rules and TDS thresholds on FD interest when calculating post-tax yields.',
      'Name your goal buckets explicitly ("Laptop Fund 2027", "Parents Travel")—research shows named goals boost follow-through.'
    ],
    resources: [
      {
        title: 'Post Office Saving Schemes — Features, Advantages & Documents',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/post-office-saving-schemes-schemes-advantages-and-documents/',
        type: 'Article',
        description: 'Breakdown of sovereign-backed Indian Post Office schemes including PPF, RD, MIS, and Senior Citizen Savings.'
      },
      {
        title: 'National Savings Certificate (NSC) — Complete Guide',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/national-savings-certificate-nsc-a-complete-guide/',
        type: 'Article',
        description: 'Eligibility, compounding structure, lock-in period, and tax treatment of NSC fixed-income certificates.'
      },
      {
        title: 'Employees’ Provident Fund (EPF) — Complete Guide',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/employees-provident-fund-epf-a-complete-guide/',
        type: 'Article',
        description: 'How salaried employer/employee contributions, tax exemption, and compounding work in EPF.'
      },
      {
        title: 'RBI Financial Education Portal',
        source: 'Reserve Bank of India (RBI)',
        url: 'https://www.rbi.org.in/financialeducation/',
        type: 'Official Guide',
        description: 'RBI consumer literacy booklets on safe banking habits, deposits, and deposit protection.'
      }
    ],
    miniQuiz: {
      question: 'What is a "Sinking Fund" primarily used for in personal finance?',
      options: [
        'To gamble on day-trading penny stocks',
        'To save incrementally for a known upcoming expense like car insurance or festive travel',
        'To hide debt from credit bureaus',
        'To pay off bank overdraft fees automatically'
      ],
      correctIndex: 1,
      explanation: 'A sinking fund builds small monthly amounts toward a predictable future expense, eliminating seasonal cash crunches and credit card borrowing.'
    },
    bonusQuestions: [
      {
        question: 'If your savings account pays 3% interest while consumer inflation is 6%, what is happening to your purchasing power?',
        options: [
          'It is doubling every 10 years',
          'It is shrinking by roughly 3% per year in real terms',
          'It stays unaffected because bank balances never drop in rupee count',
          'Inflation only affects stock investors'
        ],
        correctIndex: 1,
        explanation: 'A nominal return lower than inflation produces a negative real return (~3% − 6% = −3%), meaning the same money buys fewer goods next year.'
      }
    ]
  },
  {
    id: 'investing',
    title: 'Investment Basics & Asset Classes',
    icon: 'trending-up',
    category: 'investing',
    categoryName: 'Investment Awareness',
    level: 'Beginner',
    readTime: '8 min read',
    relatedCalcLabel: 'Open Compound Interest / SIP Simulator',
    summary: 'Master equities, debt, gold, index funds, Direct vs. Regular plans, and Rupee Cost Averaging through SIPs to build inflation-beating wealth.',
    learningObjectives: [
      'Understand the four core asset classes—Equities, Fixed Income/Debt, Gold, and Cash—and why diversification protects portfolios.',
      'Differentiate Active Mutual Funds vs. Low-Cost Index Funds, and Direct Plans vs. Regular Plans.',
      'Apply Rupee Cost Averaging via Systematic Investment Plans (SIPs) without trying to time the market.'
    ],
    description: `Saving protects your principal from loss, but investing grows your purchasing power by owning productive economic assets. Over 10–20 year horizons, diversified equity markets (such as Nifty 50 or Sensex companies) have historically beaten inflation by a wide margin because businesses grow revenues, innovate, and pass rising prices along. Meanwhile, fixed-income assets and gold stabilize your portfolio when stock markets swing.`,
    sections: [
      {
        heading: '1. The Four Core Asset Classes & Role in a Portfolio',
        paragraphs: [
          'Every sound portfolio blends assets that behave differently across economic cycles. Putting 100% into one stock—or keeping 100% in low-yield bank deposits—exposes you either to sharp drawdowns or slow inflation erosion.'
        ],
        comparisonTable: {
          headers: ['Asset Class', 'Primary Role', 'Volatility', 'Suggested Holding Horizon'],
          rows: [
            ['Equities (Stocks / Equity MFs)', 'Long-term wealth & inflation-beating growth', 'High short-term, smooths over time', '5–7+ years'],
            ['Debt (Bonds, FDs, Debt MFs)', 'Capital stability & predictable cash flow', 'Low to Moderate', '1–5 years (or portfolio ballast)'],
            ['Gold (SGBs / Gold ETFs)', 'Currency & inflation hedge during crises', 'Moderate', '5+ years (5–10% allocation)'],
            ['Cash / Liquid Funds', 'Instant liquidity & emergency buffer', 'Minimal', '0–12 months']
          ]
        }
      },
      {
        heading: '2. Mutual Funds, Index Funds & The Direct Plan Advantage',
        paragraphs: [
          'A Mutual Fund pools money from thousands of investors and buys a diversified basket of securities managed by SEBI-regulated Asset Management Companies (AMCs). Broad Index Funds simply track benchmarks like Nifty 50 at rock-bottom fees.',
          'Always check whether you are buying a Direct Plan or a Regular Plan. Regular plans embed 0.5%–1.2% annual distributor commissions inside the Expense Ratio—compounded over 20 years, that tiny fee gap can cost you 15–20% of your final wealth!'
        ],
        callout: {
          type: 'warning',
          title: 'Beware of Finfluencer Stock Tips & F&O Traps',
          text: 'SEBI studies show over 90% of individual Futures & Options (F&O) traders lose money. Long-term retail wealth comes overwhelmingly from disciplined diversified investing, not intraday trading.'
        }
      },
      {
        heading: '3. How Rupee Cost Averaging Works in a SIP',
        paragraphs: [
          'With a Systematic Investment Plan (SIP), you invest a fixed amount every month regardless of whether the market is up or down. When Net Asset Value (NAV) falls, your fixed rupee buys more units; when NAV rises, it buys fewer—automatically lowering your average purchase price over volatile cycles.'
        ],
        formula: {
          label: 'Net Asset Value (NAV) & Unit Allocation',
          expression: 'Units Allotted = Monthly SIP Amount ÷ Scheme NAV on Allotment Date',
          example: 'Investing ₹5,000 at NAV ₹50 buys 100 units; if the market dips to NAV ₹40 next month, ₹5,000 buys 125 units.'
        }
      }
    ],
    example: {
      scenario: 'The power of Systematic Investment Plans (SIP) over 20 years:',
      breakdown: [
        { label: 'Monthly Discipline', detail: 'A 25-year-old starts an automated ₹5,000/month SIP in a Direct Nifty 50 Index Fund.' },
        { label: 'Total Out-of-Pocket Capital', detail: '₹5,000 × 240 months = ₹12,00,000 (₹12 Lakhs) contributed over 20 years.' },
        { label: 'Assumed 12% Annualized Growth', detail: 'Final corpus reaches ~₹49.95 Lakhs—meaning ~₹37.95 Lakhs (76% of total wealth!) came purely from compounding returns.' }
      ]
    },
    keyTerms: [
      { term: 'Asset Allocation', definition: 'Splitting wealth across Equities, Debt, Gold, and Cash based on your goal timeline and risk tolerance.' },
      { term: 'Equity Index Fund', definition: 'A passive mutual fund replicating a market index (like Nifty 50 or Sensex) with ultra-low expense ratios.' },
      { term: 'Expense Ratio', definition: 'The annual percentage fee charged by a mutual fund to manage your money, deducted daily from NAV.' },
      { term: 'Direct vs Regular Plan', definition: 'Direct plans skip distributor commissions (lower expense ratio, higher investor returns); Regular plans pay an intermediary.' },
      { term: 'Rupee Cost Averaging', definition: 'Buying more mutual fund units during dips and fewer at peaks via fixed periodic SIP installments.' }
    ],
    practicalTips: [
      'Never put money needed within 3 years into equity markets; short-term volatility can force you to sell at a loss.',
      'Check the Expense Ratio and opt for Direct Plans if you do not rely on a paid financial advisor.',
      'Do not stop your SIPs when markets fall 10–20%—market downturns are when your SIP accumulates the cheapest units!',
      'Verify SEBI registration before trusting any investment advisor or platform.'
    ],
    resources: [
      {
        title: 'Zerodha Varsity — Personal Finance: Mutual Funds (Module 11)',
        source: 'Zerodha Varsity',
        url: 'https://zerodha.com/varsity/module/personalfinance/',
        type: 'Full Curriculum',
        description: 'Free 30+ chapter Indian personal finance series covering NAV, factsheets, equity/debt categories, and portfolio construction.'
      },
      {
        title: 'Investment Basics: How It Works, Types & Examples',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/investment-basics-works-types-examples/',
        type: 'Article',
        description: 'Structured guide to asset classes, risk-return trade-offs, and foundational investment principles.'
      },
      {
        title: 'Systematic Investment Plan (SIP) — Meaning, Benefits & Working',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/systematic-investment-plan-sip-meaning-benefits-and-how-it-works/',
        type: 'Article',
        description: 'Detailed explanation of SIP mechanics, step-up SIPs, rupee cost averaging, and compounding.'
      },
      {
        title: 'What Is a SIP? — Official Investor Awareness Guide',
        source: 'AMFI (Mutual Funds Sahi Hai)',
        url: 'https://www.mutualfundssahihai.com/en/what-is-sip',
        type: 'Official Guide',
        description: 'AMFI’s official beginner guide to starting KYC-compliant SIPs and matching schemes to goals.'
      },
      {
        title: 'SEBI Investor Education Portal',
        source: 'SEBI India',
        url: 'https://investor.sebi.gov.in/',
        type: 'Regulator Portal',
        description: 'Official SEBI handbooks, investor awareness tests, and fraud-prevention resources.'
      }
    ],
    miniQuiz: {
      question: 'Why is asset diversification widely considered essential for long-term investors?',
      options: [
        'It guarantees that you will never experience a single day of market drop',
        'It spreads your risk so a downturn in one sector or asset class is cushioned by others',
        'It exempts you from paying all capital gains taxes forever',
        'It eliminates the need to maintain an emergency fund'
      ],
      correctIndex: 1,
      explanation: 'Diversification balances risk across uncorrelated assets—when equities drop, fixed income or gold often hold value and reduce portfolio drawdowns.'
    },
    bonusQuestions: [
      {
        question: 'Over a 20-year SIP, why does choosing a "Direct" mutual fund plan typically generate more wealth than an identical "Regular" plan?',
        options: [
          'Direct plans invest in completely different secret stocks',
          'Direct plans exclude ongoing distributor commissions, resulting in a lower annual Expense Ratio',
          'Regular plans lock your money for 30 years',
          'Direct plans guarantee fixed 18% returns'
        ],
        correctIndex: 1,
        explanation: 'Both plans hold the exact same portfolio, but Direct plans charge a lower Expense Ratio because no intermediary commission is deducted from NAV.'
      }
    ]
  },
  {
    id: 'credit-cards',
    title: 'Credit Cards & Credit Health',
    icon: 'credit-card',
    category: 'debt',
    categoryName: 'Credit & Debt',
    level: 'Beginner',
    readTime: '7 min read',
    relatedCalcLabel: 'Simulate Debt Payoff in Calculators',
    summary: 'Leverage 45-day interest-free credit and build a 750+ CIBIL score while avoiding revolving interest traps and utilization penalties.',
    learningObjectives: [
      'Understand the 5 pillars determining your 300–900 CIBIL credit score and how to reach 750+.',
      'Calculate Credit Utilization Ratio (CUR) and keep it safely below 30%.',
      'Spot the difference between Total Amount Due, Minimum Amount Due, and grace-period forfeiture.'
    ],
    description: `Used properly, a credit card is one of the smartest payment tools available: it provides zero-liability fraud protection, 30–45 days of interest-free float on cash that continues earning bank interest, and cashback/travel rewards. Used carelessly, it becomes the single most expensive debt trap in personal finance—charging 36% to 45% annualized interest plus GST the moment you revolve even ₹1 past your due date.`,
    sections: [
      {
        heading: '1. Anatomy of Your CIBIL Score (300 to 900)',
        paragraphs: [
          'In India, bureaus like TransUnion CIBIL, Experian, Equifax, and CRIF High Mark score your repayment track record. Scoring 750+ unlocks faster approvals and lowest interest rates on future home or education loans.'
        ],
        comparisonTable: {
          headers: ['Score Factor', 'Approximate Weight', 'Healthy Habit to Score High'],
          rows: [
            ['Payment History', '~35%', 'Zero missed/late payments; enable Auto-Pay for Total Amount Due'],
            ['Credit Utilization Ratio', '~30%', 'Keep billed balance under 30% (ideally <10%) of total limit'],
            ['Credit Age & History', '~15%', 'Retain your oldest no-fee card open rather than closing it'],
            ['Credit Mix', '~10%', 'Balanced mix of secured (home/auto) & unsecured credit over time'],
            ['Hard Inquiries', '~10%', 'Avoid applying for multiple cards/loans within short 3-month bursts']
          ]
        }
      },
      {
        heading: '2. The "Minimum Amount Due" & Grace Period Trap',
        paragraphs: [
          'Every card statement lists two figures: Total Amount Due and Minimum Amount Due (usually 5% of balance). Paying only the Minimum avoids a late-payment penalty fee, but **immediately voids your interest-free grace period**!',
          'Once you revolve a balance, interest (~3%–3.75% per month = 36%–45% APR) begins accruing daily not only on the remaining unpaid amount, but also on every brand-new swipe from the day of purchase.'
        ],
        formula: {
          label: 'Credit Utilization Ratio (CUR)',
          expression: 'CUR (%) = (Current Statement Balance ÷ Total Credit Limit) × 100',
          example: 'With a ₹1,00,000 limit, keep statement balances below ₹30,000 (and ideally pay down before statement generation if higher).'
        },
        callout: {
          type: 'warning',
          title: 'Never Withdraw Cash on a Credit Card',
          text: 'ATM cash advances carry an immediate 2.5%–3% cash fee plus interest accruing from Day 1 with zero grace period.'
        }
      }
    ],
    example: {
      scenario: 'The "Minimum Amount Due" compounding nightmare on a ₹50,000 card bill:',
      breakdown: [
        { label: 'Starting Balance', detail: '₹50,000 swipe at 42% p.a. (3.5% per month) + 18% GST on interest.' },
        { label: 'Paying Only 5% Minimum Due', detail: 'Month 1 you pay ₹2,500, thinking you are safe. Meanwhile ~₹1,663 + GST is added back as interest!' },
        { label: 'Long-Term Damage', detail: 'Assuming no new purchases, clearing that ₹50,000 via minimums takes over 7–8 years and costs ₹45,000+ in extra interest.' }
      ]
    },
    keyTerms: [
      { term: 'Credit Utilization Ratio (CUR)', definition: 'Percentage of your revolving credit limit currently reported as used; keeping CUR under 30% signals low risk.' },
      { term: 'Grace Period', definition: 'Interest-free window (up to 45–50 days) between purchase date and due date—valid ONLY when prior bills are paid in full.' },
      { term: 'CIBIL Score', definition: 'A 3-digit creditworthiness score (300–900) used by Indian banks to evaluate loan eligibility and interest pricing.' },
      { term: 'Total vs Minimum Amount Due', definition: 'Total clears the entire bill interest-free; Minimum (typically 5%) merely avoids late default while triggering 36–45% interest.' },
      { term: 'Hard Inquiry', definition: 'A credit bureau pull triggered when you formally apply for a new loan or card; too many in a short window hurt your score.' }
    ],
    practicalTips: [
      'Enable "Auto-Pay: Total Amount Due" from your primary savings account on every credit card.',
      'Treat your credit card strictly as a debit card—never swipe unless cash already exists in your bank.',
      'If a big planned purchase exceeds 30% of your limit, prepay part of it before the monthly statement generation date.',
      'Pull your free annual CIBIL report once a year to catch unauthorized accounts or reporting errors early.'
    ],
    resources: [
      {
        title: 'CIBIL — Full Form, Importance, Benefits & Score Factors',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/cibil-full-form-importance-benefits-and-factors/',
        type: 'Article',
        description: 'Complete overview of how CIBIL scores are calculated, ideal score tiers, and actionable improvement habits.'
      },
      {
        title: 'How Credit Cards Work: Types, Eligibility & Advantages',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/credit-card-work-types-eligibility-documents-required-advantages/',
        type: 'Article',
        description: 'Billing cycles, grace periods, interest mechanics, and fee structures explained clearly.'
      },
      {
        title: 'Difference Between Credit Card and Debit Card',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/difference-between-credit-card-and-debit-card/',
        type: 'Comparison',
        description: 'Side-by-side comparison of liability, interest, credit-building impact, and spending discipline.'
      },
      {
        title: 'RBI For Common Person — Banking & Cardholder Guidelines',
        source: 'Reserve Bank of India (RBI)',
        url: 'https://www.rbi.org.in/commonman/English/Scripts/Home.aspx',
        type: 'Official Portal',
        description: 'RBI master directions protecting credit/debit card users against unsolicited cards, billing errors, and fraud.'
      }
    ],
    miniQuiz: {
      question: 'What is the recommended maximum Credit Utilization Ratio (CUR) to help build and maintain a strong credit score?',
      options: [
        'Under 30% of your total credit limit',
        'Exactly 95% to 100% of your limit',
        'Credit utilization has zero effect on CIBIL scores',
        'Over 100% using emergency over-limit buffers'
      ],
      correctIndex: 0,
      explanation: 'Keeping CUR under 30% (and ideally under 10%) signals responsible credit usage and positively supports a 750+ CIBIL score.'
    },
    bonusQuestions: [
      {
        question: 'If your credit card bill is ₹40,000 and you pay ₹2,000 (Minimum Amount Due) by the due date, what happens next?',
        options: [
          'The remaining ₹38,000 stays completely interest-free until next year',
          'Your interest-free grace period ends and high interest (36–45% APR) applies to the unpaid balance and new purchases',
          'Your credit limit automatically doubles',
          'Your CIBIL score jumps by 50 points'
        ],
        correctIndex: 1,
        explanation: 'Paying only the Minimum Due avoids a late fee, but cancels your grace period and starts daily compounding interest at 3–3.75% per month.'
      }
    ]
  },
  {
    id: 'loans',
    title: 'Loans, EMIs & Debt Management',
    icon: 'file-text',
    category: 'debt',
    categoryName: 'Credit & Debt',
    level: 'Intermediate',
    readTime: '8 min read',
    relatedCalcLabel: 'Open Loan EMI Amortization Calculator',
    summary: 'Decode loan amortization, expose Flat vs. Reducing Balance rate illusions, keep Debt-to-Income healthy, and slash lakhs via prepayments.',
    learningObjectives: [
      'Understand how EMI amortization shifts from mostly interest in early years to mostly principal later.',
      'Distinguish deceptive "Flat Interest Rates" from true "Reducing Balance" APRs before signing any loan.',
      'Compare Debt Avalanche vs. Debt Snowball payoff methods and evaluate prepayment savings.'
    ],
    description: `Not all debt is equal. Borrowing at reasonable rates to finance education or a home (productive/appreciating assets) can accelerate progress, whereas borrowing via personal loans, BNPL apps, or payday lenders for depreciating lifestyle wants silently mortgages your future income. Mastering loan amortization and interest math saves lakhs over a 10–20 year career.`,
    sections: [
      {
        heading: '1. The Standard EMI Formula & Amortization Curve',
        paragraphs: [
          'In an Equated Monthly Installment (EMI) loan, your total monthly payment stays fixed (assuming fixed rates), but the mix inside it shifts dramatically. In Year 1 of a 20-year home loan, roughly 80–85% of your EMI pays interest and only 15–20% reduces your principal!',
          'That is why making even small principal prepayments in Years 1–5 delivers massive interest savings compared to prepaying in Year 18.'
        ],
        formula: {
          label: 'Monthly EMI Formula',
          expression: 'EMI = P × r × (1 + r)^n ÷ [(1 + r)^n − 1]',
          example: 'Where P = Principal, r = Monthly Interest Rate (Annual % ÷ 12 ÷ 100), n = Total Monthly Installments.'
        }
      },
      {
        heading: '2. Flat Rate Trap vs. Reducing Balance Rate',
        paragraphs: [
          'Some consumer-durable, vehicle, and personal loan salespeople quote a seemingly low "10% flat rate". On a flat rate, interest is charged on the ENTIRE original principal every year even though you repay principal monthly—meaning a 10% flat rate actually equals ~18% true reducing-balance APR!'
        ],
        comparisonTable: {
          headers: ['Feature', 'Reducing Balance Rate (Standard)', 'Flat Interest Rate (Watch Out)'],
          rows: [
            ['Interest Base', 'Calculated only on remaining unpaid principal', 'Charged on original principal throughout tenure'],
            ['Effective Cost (e.g. 10% for 3 yrs on ₹1L)', '~₹16,162 total interest', '₹30,000 total interest (nearly 2× cost!)'],
            ['Regulatory Disclosure', 'Check RBI Key Fact Statement (KFS) APR', 'Always demand annualized APR before signing']
          ]
        }
      },
      {
        heading: '3. Avalanche vs. Snowball Debt Payoff Strategies',
        paragraphs: [
          'If you carry multiple debts (e.g., a credit card, bike loan, and personal loan), pay minimums on all of them and concentrate every extra rupee on one target loan at a time:'
        ],
        bullets: [
          { title: 'Debt Avalanche (Mathematically Optimal)', detail: 'Attack the debt with the highest interest rate first (usually credit cards at 36–42%, then personal loans at 14–18%). Minimizes total interest paid.' },
          { title: 'Debt Snowball (Behaviorally Motivating)', detail: 'Clear the smallest rupee balance first to free up quick wins and cash flow, then roll that payment into the next smallest debt.' },
          { title: 'Healthy DTI Ceiling', detail: 'Keep total combined EMIs below 35–40% of net monthly take-home income so emergencies don’t trigger defaults.' }
        ]
      }
    ],
    example: {
      scenario: 'Prepaying just ONE extra EMI per year on a ₹30 Lakh Home Loan:',
      breakdown: [
        { label: 'Base Loan Terms', detail: '₹30,00,000 loan for 20 years at 8.5% p.a. Monthly EMI: ₹26,035.' },
        { label: 'Without Prepayment', detail: 'Total interest paid over 20 years: ~₹32.48 Lakhs (more than the ₹30L borrowed!).' },
        { label: 'With 1 Extra EMI/Year', detail: 'Paying one extra ₹26,035 annually toward principal closes the loan ~4 years early and saves over ₹6.5 Lakhs in interest!' }
      ]
    },
    keyTerms: [
      { term: 'EMI (Equated Monthly Installment)', definition: 'Fixed monthly payment combining both interest on remaining balance and principal repayment.' },
      { term: 'Reducing Balance Interest', definition: 'Standard loan calculation charging interest solely on the remaining unpaid principal after each EMI.' },
      { term: 'Key Fact Statement (KFS)', definition: 'Mandatory RBI disclosure showing exact APR, processing fees, and total loan cost in plain figures.' },
      { term: 'Debt-to-Income (DTI) Ratio', definition: 'Percentage of monthly income consumed by all EMIs combined; keeping DTI under 35–40% protects financial flexibility.' },
      { term: 'Prepayment / Foreclosure', definition: 'Paying extra principal ahead of schedule; RBI prohibits prepayment penalties on floating-rate individual home loans.' }
    ],
    practicalTips: [
      'Always ask for the Key Fact Statement (KFS) and compare APRs rather than monthly flat-rate pitches.',
      'Whenever your salary increases by 10%, consider stepping up your home/education loan EMI by 5%—it cuts tenure dramatically.',
      'Keep total EMIs (housing + car + gadgets) under 35% of net take-home pay.',
      'Avoid "Zero-Cost EMI" traps on non-essential gadgets if they lock up your credit limit or carry hidden processing GST.'
    ],
    resources: [
      {
        title: 'What Is a Personal Loan? — Eligibility, Interest & Risks',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/what-is-a-personal-loan/',
        type: 'Article',
        description: 'How unsecured personal loans work, interest considerations, and when to avoid borrowing.'
      },
      {
        title: 'Payday & High-Cost Short-Term Loans — How They Work & Traps',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/what-is-payday-loan-and-how-it-works/',
        type: 'Article',
        description: 'Understanding predatory short-term loan fees, rollovers, and high-APR debt spirals.'
      },
      {
        title: 'Secured Loans (Home Equity) — Mechanics & Requirements',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/home-equity-loan-meaning-works-requirement/',
        type: 'Article',
        description: 'How collateralized lending differs from unsecured borrowing in cost, eligibility, and risk.'
      },
      {
        title: 'RBI For Common Person — Fair Lending & Borrower Rights',
        source: 'Reserve Bank of India (RBI)',
        url: 'https://www.rbi.org.in/commonman/English/Scripts/Home.aspx',
        type: 'Official Portal',
        description: 'Official borrower protections, grievance redressal, and fair-practice rules for Indian banks & NBFCs.'
      }
    ],
    miniQuiz: {
      question: 'In a standard amortized loan repayment, during which portion of the loan tenure is the interest component of your EMI the highest?',
      options: [
        'In the very first few years of the loan',
        'In the final year right before the loan closes',
        'The interest amount is mathematically identical on every single installment',
        'Interest is only billed if you miss a payment'
      ],
      correctIndex: 0,
      explanation: 'Because the unpaid principal is largest at the start, early EMIs are heavily weighted toward interest; later EMIs go mostly toward principal.'
    },
    bonusQuestions: [
      {
        question: 'If a lender pitches a "10% flat interest rate" instead of a "10% reducing balance rate" on a 3-year loan, which is actually costlier?',
        options: [
          'They cost the exact same total rupee interest',
          'The 10% flat rate costs nearly double in total interest (~18% effective APR)',
          'The reducing balance rate always costs more',
          'Flat rates charge zero interest in Year 1'
        ],
        correctIndex: 1,
        explanation: 'A flat rate calculates interest on the full original principal throughout the tenure rather than the declining balance, nearly doubling effective borrowing cost.'
      }
    ]
  },
  {
    id: 'insurance',
    title: 'Insurance & Risk Protection',
    icon: 'shield-check',
    category: 'insurance',
    categoryName: 'Insurance & Security',
    level: 'Essential',
    readTime: '8 min read',
    relatedCalcLabel: 'Plan Safety Buffers in Calculators',
    summary: 'Separate pure risk protection from poor-yield investment policies; size your Term Life and Health Insurance accurately to shield family wealth.',
    learningObjectives: [
      'Understand why mixing insurance and investment (Endowment/ULIPs) usually delivers weak coverage and sub-par returns.',
      'Calculate adequate Pure Term Life Cover (10–15× annual income + liabilities) if you have dependents.',
      'Evaluate Health Insurance policies using Sub-limits, Room Rent Caps, Waiting Periods, and Deductibles.'
    ],
    description: `A single medical hospitalization or sudden loss of an earning parent can wipe out 10 years of disciplined SIP investments overnight. Insurance is not meant to grow rich—it is a defensive shield that transfers catastrophic financial risk away from your household to an insurer for a predictable annual fee. Every earning adult needs two core defenses before aggressive investing: Standalone Health Insurance and (if someone depends on your income) Pure Term Life Insurance.`,
    sections: [
      {
        heading: '1. Pure Term Insurance vs. Mixed Policies (Endowment / ULIP)',
        paragraphs: [
          'Agents often pitch endowment or money-back policies because "you get your money back if you survive." The hidden catch: premiums are 8–12× costlier for tiny coverage, and the survival payout typically yields only 4–5.5% annualized—barely matching inflation.',
          'Separating protection (Pure Term Plan) from wealth creation (Mutual Fund SIP) gives far stronger protection and dramatically higher long-term corpus.'
        ],
        comparisonTable: {
          headers: ['Attribute', 'Pure Term Life Insurance', 'Traditional Endowment / Money-Back'],
          rows: [
            ['Primary Purpose', '100% pure income replacement for dependents', 'Bundled low cover + low-yield forced saving'],
            ['Cover per ₹12,000/yr (Age 25)', '~₹1 Crore Sum Assured', '~₹2–3 Lakhs Sum Assured'],
            ['Maturity Payout', 'Zero (if you outlive policy)', 'Modest 4.5%–5.5% IRR lump sum'],
            ['Flexibility', 'Cancel or pair freely with any investment', 'Heavy surrender penalties in early years']
          ]
        }
      },
      {
        heading: '2. Checklist for Buying Health Insurance in India',
        paragraphs: [
          'Never rely solely on your employer’s corporate group health policy—coverage vanishes the day you switch jobs, get laid off, or retire, right when age-related premiums soar.'
        ],
        bullets: [
          { title: 'No Room-Rent Capping', detail: 'Avoid policies capping room rent (e.g. 1% of sum insured/day); exceeding the cap triggers proportionate deductions across the entire hospital bill!' },
          { title: 'Pre-Existing Disease (PED) Waiting Period', detail: 'Standard policies impose 2–3 year waiting periods on pre-existing illnesses—buying early in your 20s clears waiting periods while healthy.' },
          { title: 'Super Top-Up Plans', detail: 'Pair a ₹5–10L base policy with a low-cost ₹25–50L Super Top-Up (with a deductible equal to your base cover) for major surgeries.' },
          { title: '100% Honest Disclosure', detail: 'Under the principle of Utmost Good Faith, never hide smoking, drinking, or past diagnoses—non-disclosure causes claim rejection.' }
        ]
      }
    ],
    example: {
      scenario: 'Separating Protection from Investing (₹1,00,000/year annual budget):',
      breakdown: [
        { label: 'Option A — Bundled Endowment Policy', detail: 'Pay ₹1,00,000/year for 20 years -> Only ₹10–15 Lakhs life cover + ~₹33 Lakhs maturity (~5% return).' },
        { label: 'Option B — Term Plan + Index SIP', detail: 'Spend ₹12,000/year on a ₹1 Crore Pure Term plan + invest the remaining ₹88,000/year (~₹7,333/mo) in a 12% index SIP.' },
        { label: '20-Year Comparison', detail: 'Option B delivers ~7–10× larger family life protection PLUS ~₹72 Lakhs in mutual fund wealth—more than double Option A!' }
      ]
    },
    keyTerms: [
      { term: 'Sum Assured', definition: 'Maximum guaranteed payout the insurer agrees to pay upon a valid death or medical claim.' },
      { term: 'Pure Term Insurance', definition: 'High-coverage life insurance paying out solely upon death during policy tenure, offering maximum cover per rupee.' },
      { term: 'Room Rent Sub-limit', definition: 'A clause restricting daily hospital room costs; breaching it triggers proportionate cuts on doctor and surgery bills too.' },
      { term: 'Deductible (Super Top-Up)', definition: 'Threshold amount paid first (by you or your base policy) before a top-up health policy kicks in.' },
      { term: 'Utmost Good Faith (Uberrimae Fidei)', definition: 'Core legal insurance principle requiring full, truthful disclosure of health and lifestyle facts by the applicant.' }
    ],
    practicalTips: [
      'If nobody financially depends on your income yet (e.g., student with self-supporting parents), prioritize Health Insurance first and delay Term Life until you have dependents or co-signed loans.',
      'Size Term Cover at 10–15× your annual income plus outstanding liabilities (like home loans).',
      'Check Claim Settlement Ratio (CSR), Amount Settlement Ratio, and hospital cashless network near your home.',
      'Always keep nominee details updated and inform family members where policy documents are stored.'
    ],
    resources: [
      {
        title: 'Insurance: Meaning, Functions & Role in Risk Management',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/business-studies/what-is-insurance-functions-of-insurance/',
        type: 'Article',
        description: 'Foundational concepts of risk pooling, protection, certainty, and economic functions of insurance.'
      },
      {
        title: '7 Core Principles of Insurance Explained',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/business-studies/principles-of-insurance/',
        type: 'Article',
        description: 'Understand Utmost Good Faith, Insurable Interest, Indemnity, Subrogation, and Proximate Cause.'
      },
      {
        title: 'Life vs General Insurance Policies Compared',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/business-studies/difference-between-life-marine-and-fire-insurance/',
        type: 'Comparison',
        description: 'Structural differences between life coverage contracts and indemnity-based general insurance.'
      },
      {
        title: 'IRDAI Policyholder Protection Portal',
        source: 'IRDAI Policyholder Portal',
        url: 'https://policyholder.gov.in/',
        type: 'Official Guide',
        description: 'Official Indian regulator guide to policyholder rights, claim processes, free-look periods, and Bima Bharosa grievance redressal.'
      }
    ],
    miniQuiz: {
      question: 'Which type of life insurance provides the highest life protection coverage for your dependents at the lowest annual premium cost?',
      options: [
        'Pure Term Life Insurance',
        'Traditional Endowment Policy',
        'Unit Linked Insurance Plan (ULIP)',
        'Money-Back Guarantee Scheme'
      ],
      correctIndex: 0,
      explanation: 'Pure term insurance removes investment charges and maturity payouts, delivering 10–15× annual income protection for a fraction of bundled policy premiums.'
    },
    bonusQuestions: [
      {
        question: 'Why should young professionals buy a personal health insurance policy even if their employer already provides corporate health cover?',
        options: [
          'Corporate cover stops if you change jobs, take a break, or retire—when premiums and waiting periods are much harder to clear',
          'Personal policies refund 100% of premiums every December',
          'Corporate policies never cover hospitalization',
          'Having two policies makes all taxes zero'
        ],
        correctIndex: 0,
        explanation: 'Employer group insurance is tied to employment. An independent personal policy locks in insurability early and clears pre-existing disease waiting periods while you are young.'
      }
    ]
  },
  {
    id: 'taxes',
    title: 'Tax Planning & Deductions',
    icon: 'receipt',
    category: 'knowledge',
    categoryName: 'Basic Financial Knowledge',
    level: 'Intermediate',
    readTime: '8 min read',
    relatedCalcLabel: 'Simulate Surplus After Tax in Calculators',
    summary: 'Compare India’s New vs. Old Tax Regimes, optimize Sections 80C, 80D, and NPS 80CCD(1B), and understand STCG vs. LTCG capital gains rules.',
    learningObjectives: [
      'Decide mathematically between the New Tax Regime (default, lower slabs) and Old Tax Regime (itemized deductions).',
      'Use ELSS, EPF, PPF, Health Insurance (80D), and NPS (80CCD(1B)) strategically instead of panic-buying bad policies in March.',
      'Understand TDS, Annual Information Statement (AIS), and equity/debt capital gains taxation.'
    ],
    description: `Tax planning is NOT tax evasion—it is the completely legal practice of structuring your salary exemptions, deductions, and investment holding periods so you keep more of every rupee you earn. Too many earners lose ₹30,000–₹60,000 a year simply by picking the wrong tax regime or locking money into low-yield insurance plans in March just to save Section 80C tax.`,
    sections: [
      {
        heading: '1. New Tax Regime vs. Old Tax Regime — How to Choose',
        paragraphs: [
          'Under current Indian income tax rules, the New Tax Regime is the default option featuring lower progressive slab rates, higher rebate thresholds, and a standard deduction—without needing complex receipts. The Old Tax Regime retains higher slab rates but allows deductions like HRA, Home Loan Interest (Sec 24b), Section 80C, Section 80D, and NPS 80CCD(1B).',
          'Rule of thumb: Run both regimes side by side every April. If your eligible Old Regime deductions (HRA + 80C + 80D + Home Loan Interest) are modest, the New Regime often wins and frees your cash flow from unnecessary 5–15 year lock-ins!'
        ],
        comparisonTable: {
          headers: ['Feature', 'New Tax Regime (Default)', 'Old Tax Regime (Opt-In)'],
          rows: [
            ['Slab Rates & Rebate', 'Lower progressive slabs & generous rebate limit', 'Higher base slabs above ₹5 Lakhs'],
            ['Section 80C (₹1.5L) / 80D / HRA', 'Not available', 'Fully claimable with valid proofs'],
            ['Standard Deduction (Salaried)', 'Available', 'Available (₹50,000)'],
            ['Investment Flexibility', 'Invest freely for returns without lock-in pressure', 'Incentivizes ELSS, PPF, NPS, Home Loan deductions']
          ]
        }
      },
      {
        heading: '2. High-Value Deductions (Old Regime) & Lock-In Comparison',
        paragraphs: [
          'When opting for the Old Tax Regime, prioritize deductions you actually benefit from—like EPF, Term/Health Insurance, and ELSS equity funds—before buying rigid instruments.'
        ],
        bullets: [
          { title: 'Section 80C (Up to ₹1,50,000)', detail: 'Includes EPF, PPF (15-yr lock-in), ELSS Mutual Funds (3-yr lock-in, shortest!), NSC (5-yr), and home loan principal.' },
          { title: 'Section 80D (Health Insurance)', detail: 'Up to ₹25,000 for self/spouse/kids + ₹25,000 for parents (₹50,000 if parents are 60+ senior citizens).' },
          { title: 'Section 80CCD(1B) (NPS Tier 1)', detail: 'Exclusive extra ₹50,000 deduction over and above the ₹1.5 Lakh Section 80C ceiling.' }
        ]
      },
      {
        heading: '3. Capital Gains Basics (STCG vs. LTCG)',
        paragraphs: [
          'Profits from selling shares or equity mutual funds are taxed based on holding period. Listed equity held ≤12 months attracts Short-Term Capital Gains (STCG), while holding >12 months qualifies for preferential Long-Term Capital Gains (LTCG) with an annual exemption threshold (₹1.25 Lakhs/year on listed equities). Patience literally reduces your tax rate!'
        ],
        callout: {
          type: 'tip',
          title: 'Always Check Form 26AS & AIS Before Filing ITR',
          text: 'Before filing your annual Income Tax Return (due July 31 for non-audit individuals), verify your AIS (Annual Information Statement) on incometax.gov.in so bank interest, dividends, and TDS credits match.'
        }
      }
    ],
    example: {
      scenario: 'Smart Tax Savings vs. Last-Minute March Panic (Old Regime Example):',
      breakdown: [
        { label: 'Section 80C (₹1,50,000)', detail: '₹72,000 automatic EPF + ₹60,000 ELSS SIP (₹5,000/mo, 3-yr lock-in) + ₹18,000 Term Plan.' },
        { label: 'Section 80D (₹45,000)', detail: '₹15,000 self health policy + ₹30,000 senior-citizen parents’ health insurance.' },
        { label: 'Section 80CCD(1B) (₹50,000)', detail: '₹50,000 voluntary NPS Tier-1 allocation—total ₹2,45,000 sheltered from taxable income while building real wealth!' }
      ]
    },
    keyTerms: [
      { term: 'Old vs New Tax Regime', definition: 'Two parallel tax frameworks in India: Old offers itemized deductions (80C/80D/HRA); New offers lower slab rates with minimal exemptions.' },
      { term: 'ELSS (Equity Linked Savings Scheme)', definition: 'Diversified equity mutual fund eligible under Section 80C featuring the shortest lock-in period (3 years).' },
      { term: 'TDS (Tax Deducted at Source)', definition: 'Advance tax withheld by employers or banks before paying salary or interest, credited against your PAN.' },
      { term: 'AIS (Annual Information Statement)', definition: 'Comprehensive tax portal summary showing your salary, interest, dividends, mutual fund sales, and TDS.' },
      { term: 'STCG vs LTCG', definition: 'Short-Term vs Long-Term Capital Gains; holding equity >12 months qualifies for lower LTCG rates and annual exemption limits.' }
    ],
    practicalTips: [
      'Compare Old vs. New Tax Regimes every April on the official Income Tax calculator before declaring investments to HR.',
      'Start an ELSS SIP in April rather than investing a ₹1.5 Lakh lump sum in March—you get rupee cost averaging too.',
      'File your ITR on time even if your employer deducted full TDS; filing unlocks loan approvals, visa processing, and capital loss carry-forwards.',
      'Even under the New Regime, employer NPS contributions under Section 80CCD(2) remain deductible!'
    ],
    resources: [
      {
        title: 'Income Tax in India — Overview, Slabs & Concepts',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/income-tax/',
        type: 'Article',
        description: 'Structured guide to Indian income tax heads, assessment vs. financial year, and exemptions.'
      },
      {
        title: 'Taxes: Meaning, Types, Calculation & How to File',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/taxes-meaning-types-calculation-how-to-file/',
        type: 'Article',
        description: 'Clear breakdown of direct vs. indirect taxes, tax calculation steps, and ITR filing workflow.'
      },
      {
        title: 'ELSS Mutual Funds (Section 80C) — A Complete Guide',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/equity-linked-saving-schemes-elss-a-complete-guide/',
        type: 'Article',
        description: 'How ELSS combines 3-year tax-saving liquidity with long-term equity wealth creation.'
      },
      {
        title: 'National Pension System (NPS) — Complete Guide',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/national-pension-scheme-nps-a-complete-guide/',
        type: 'Article',
        description: 'Tier-1 vs Tier-2 accounts, equity-debt auto-choice, and Section 80CCD tax deductions explained.'
      },
      {
        title: 'Income Tax Department Official e-Filing Portal',
        source: 'Income Tax India',
        url: 'https://www.incometax.gov.in/iec/foportal/',
        type: 'Official Portal',
        description: 'Official Government of India portal for tax calculators, AIS verification, and free ITR filing.'
      }
    ],
    miniQuiz: {
      question: 'Which of the following Section 80C tax-saving investment instruments has the shortest mandatory lock-in period?',
      options: [
        'ELSS (Equity Linked Savings Scheme Mutual Funds) — 3 years',
        'PPF (Public Provident Fund) — 15 years',
        'Tax-saving Bank Fixed Deposit — 5 years',
        'National Savings Certificate (NSC) — 5 years'
      ],
      correctIndex: 0,
      explanation: 'ELSS mutual funds carry a 3-year statutory lock-in (shortest in Section 80C) while investing in diversified equities.'
    },
    bonusQuestions: [
      {
        question: 'Why should salaried taxpayers compare the New and Old Tax Regimes at the start of the financial year rather than blindly buying 80C policies?',
        options: [
          'Because under the New Regime, lower slab rates may save more tax without locking money into low-yield products',
          'Because the Old Regime bans mutual funds',
          'Because TDS only applies under the New Regime',
          'Because ITR filing is not required in the Old Regime'
        ],
        correctIndex: 0,
        explanation: 'If your deductions are below the breakeven threshold, the New Regime yields lower tax while letting you invest 100% flexibly.'
      }
    ]
  },
  {
    id: 'emergency-funds',
    title: 'Building an Emergency Fund',
    icon: 'shield-alert',
    category: 'saving',
    categoryName: 'Saving & Budgeting',
    level: 'Beginner',
    readTime: '6 min read',
    relatedCalcLabel: 'Open Emergency Fund Target Calculator',
    summary: 'Size your 3–12 month crisis buffer, decide what actually counts as an emergency, and park reserves safely in Sweep-in FDs and Liquid Funds.',
    learningObjectives: [
      'Calculate an accurate Emergency Fund using Essential Monthly Expenses (not total lifestyle spending).',
      'Choose the right tier (3, 6, or 9–12 months) based on job stability and family dependents.',
      'Compare Savings Accounts, Sweep-in FDs, and Liquid Mutual Funds so reserves stay safe and same-day accessible.'
    ],
    description: `FinSmart's field survey of young adults in Pune revealed that over 60% of respondents rely on family borrowing or debt when an unexpected ₹15,000–₹30,000 crisis strikes. An emergency fund is your personal financial airbag: it ensures a sudden job layoff, family hospitalization gap, or laptop/vehicle breakdown never forces you to swipe a 42% APR credit card or sell equity SIPs during a market crash.`,
    sections: [
      {
        heading: '1. How Much Should You Save? (Sizing Matrix)',
        paragraphs: [
          'Base your target ONLY on non-negotiable survival costs: rent, groceries, utilities, medicines, insurance premiums, and existing EMIs. Exclude dining out, vacations, and discretionary shopping—those get paused in an emergency.'
        ],
        formula: {
          label: 'Emergency Fund Target Formula',
          expression: 'Target Buffer = (Monthly Essential Living Costs) × (Recommended Safety Months)',
          example: 'With ₹35,000 monthly essentials and a 6-month buffer, target ₹2,10,000.'
        },
        comparisonTable: {
          headers: ['Household / Career Profile', 'Recommended Buffer', 'Why'],
          rows: [
            ['Dual-income, stable sector, few dependents', '3–4 Months', 'Second salary cushions temporary income interruption'],
            ['Single-income salaried / young professional', '6 Months', 'Covers full job-search cycle comfortably'],
            ['Freelancer, commission earner, business owner', '9–12 Months', 'Absorbs irregular client cash flows and seasonal dips']
          ]
        }
      },
      {
        heading: '2. Where to Park Your Emergency Fund (And Where NOT To)',
        paragraphs: [
          'Emergency cash prioritizes two qualities above return: 100% principal safety and instant/24-hour liquidity. Never chase high returns with emergency reserves!'
        ],
        bullets: [
          { title: 'Tier 1 (Instant Access — 30–50%)', detail: 'High-yield savings account or Sweep-in FD for instant hospital deposits or midnight emergencies.' },
          { title: 'Tier 2 (24-Hour Access — 50–70%)', detail: 'Overnight or Liquid Mutual Funds (many offer Instant Redemption up to ₹50,000/day via IMPS) for better tax-deferred returns.' },
          { title: 'Strictly Avoid', detail: 'Equity mutual funds, single stocks, crypto, gold ornaments, or real estate—all can lose 20–50% value or stay illiquid right when you need cash.' }
        ],
        callout: {
          type: 'rule',
          title: 'The "Emergency vs. Impulse" Litmus Test',
          text: 'Before dipping into your emergency fund, verify all three: Is it Unexpected? Is it Necessary? Is it Urgent? A festive sale or friend’s wedding is NOT an emergency.'
        }
      }
    ],
    example: {
      scenario: 'Calculating & structuring a 6-Month Emergency Target for a young professional:',
      breakdown: [
        { label: 'Monthly Essential Costs', detail: 'Rent ₹15,000 + Groceries ₹8,000 + Bills/Transit ₹4,000 + Loan EMI ₹10,000 + Health/Meds ₹3,000 = ₹40,000/month.' },
        { label: 'Milestone 1 (Mini-Buffer)', detail: 'First build ₹40,000–₹1,20,000 (1–3 months) before starting aggressive equity investing.' },
        { label: 'Full 6-Month Fortress (₹2,40,000)', detail: 'Park ₹90,000 in an Auto-Sweep Bank FD + ₹1,50,000 in a low-risk Liquid Mutual Fund.' }
      ]
    },
    keyTerms: [
      { term: 'Essential Living Expenses', definition: 'Strict survival outflows (housing, food, utilities, medicine, minimum EMIs) excluding discretionary lifestyle wants.' },
      { term: 'Liquid Mutual Fund', definition: 'Debt mutual fund investing in ultra-short-term money-market securities (≤91 days maturity) with low volatility and T+1/instant redemption.' },
      { term: 'Overnight Fund', definition: 'Safest mutual fund category lending strictly for 1 business day, virtually eliminating interest-rate and credit risk.' },
      { term: 'Instant Redemption Facility', definition: 'SEBI-permitted liquid fund feature allowing up to ₹50,000/day per folio to arrive in your bank within minutes.' },
      { term: 'Opportunity Cost', definition: 'Modest return foregone by keeping emergency funds safe and liquid rather than invested in volatile equities.' }
    ],
    practicalTips: [
      'Build a quick ₹50,000 "starter buffer" first—even while paying off moderate debt—so minor surprises don’t trigger new credit card swipes.',
      'Automate ₹5,000–₹10,000 monthly into your emergency bucket until it hits 6 months of essentials, then redirect that monthly flow to SIPs!',
      'Recalculate your emergency target annually whenever your rent, EMIs, or family size increases.',
      'If you ever withdraw from your emergency fund for a genuine crisis, pause discretionary wants until it is replenished.'
    ],
    resources: [
      {
        title: 'Liquid Mutual Funds — Features, Suitability, Pros & Cons',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/liquid-mutual-fund-features-suitability-advantages-and-disadvantages/',
        type: 'Article',
        description: 'How liquid funds work, exit loads (graded 7-day exit load), taxation, and why they fit emergency reserves.'
      },
      {
        title: 'What Are Liquid Funds? — Official Investor Guide',
        source: 'AMFI (Mutual Funds Sahi Hai)',
        url: 'https://www.mutualfundssahihai.com/en/what-are-liquid-funds',
        type: 'Official Guide',
        description: 'AMFI’s beginner explanation of parking short-term cash safely in liquid mutual funds.'
      },
      {
        title: 'What Are Debt Funds? — Fixed-Income Risk & Liquidity',
        source: 'AMFI (Mutual Funds Sahi Hai)',
        url: 'https://www.mutualfundssahihai.com/en/what-are-debt-funds',
        type: 'Official Guide',
        description: 'Understand overnight, liquid, and short-duration debt funds for capital preservation.'
      },
      {
        title: 'NCFE Financial Literacy Resources',
        source: 'NCFE India',
        url: 'https://www.ncfe.org.in/',
        type: 'Official Portal',
        description: 'National financial education guidelines for household resilience and emergency preparedness.'
      }
    ],
    miniQuiz: {
      question: 'Where should your emergency fund ideally be parked for safety and immediate access?',
      options: [
        'In liquid, capital-safe accounts like high-yield savings, sweep-in FDs, or liquid debt funds',
        'In high-volatility speculative microcap stocks',
        'Locked in illiquid physical real estate land',
        'All kept in physical paper currency under your mattress'
      ],
      correctIndex: 0,
      explanation: 'Emergency money must prioritize absolute capital preservation and fast liquidity—never market volatility or multi-month illiquidity.'
    },
    bonusQuestions: [
      {
        question: 'If your total monthly income is ₹70,000, lifestyle spending is ₹55,000, and strict essential expenses (rent, food, bills, EMIs) are ₹35,000, what is a 6-month emergency fund target?',
        options: [
          '₹2,10,000 (6 × ₹35,000 essential expenses)',
          '₹4,20,000 (6 × ₹70,000 gross salary)',
          '₹35,000 total',
          '₹10,00,000 minimum'
        ],
        correctIndex: 0,
        explanation: 'Emergency targets cover strict survival expenses (₹35,000 × 6 = ₹2,10,000), because discretionary dining and travel pause during a crisis.'
      }
    ]
  },
  {
    id: 'compound-interest',
    title: 'The Magic of Compound Interest',
    icon: 'zap',
    category: 'knowledge',
    categoryName: 'Basic Financial Knowledge',
    level: 'Beginner',
    readTime: '7 min read',
    relatedCalcLabel: 'Open Compound Interest Growth Chart',
    summary: 'Master exponential compounding formulas, the Rule of 72, CAGR, and why starting 10 years earlier beats tripling your capital later.',
    learningObjectives: [
      'Calculate future wealth using the Compound Interest and Compound Annual Growth Rate (CAGR) formulas.',
      'Apply the Rule of 72 mentally to estimate doubling periods for investments—and inflation erosion.',
      'See why time horizon ("t" in the exponent) matters far more than chasing risky short-term tips.'
    ],
    description: `Simple interest grows in a flat straight line because you only ever earn returns on your original principal. Compound interest grows on an exponential hockey-stick curve because every rupee of profit stays invested and begins generating profits of its own. Notice the exponent "n·t" in the compound interest formula: time sits in the power, meaning the final 5 years of a 25-year journey generate more wealth than the first 15 years combined!`,
    sections: [
      {
        heading: '1. The Mathematics of Compounding & CAGR',
        paragraphs: [
          'When returns fluctuate year to year (like mutual funds), investors summarize multi-year compounding speed using CAGR (Compound Annual Growth Rate). Even a 2% difference in annual CAGR produces a massive gap over 20–30 years.'
        ],
        formula: {
          label: 'Compound Interest & Rule of 72 Formulas',
          expression: 'A = P × (1 + r/n)^(n·t)   |   Doubling Years ≈ 72 ÷ Annual Rate (%)',
          example: '₹1,00,000 at 12% compounded annually for 18 years doubles 3 times (72÷12 = 6 yrs/double) -> ~₹8,00,000 (actually ₹7.69L exact)!'
        }
      },
      {
        heading: '2. Why Delaying by Just 10 Years Is So Expensive',
        paragraphs: [
          'Every year you postpone investing removes your BIGGEST compounding year at the back end (Year 30, not Year 1!). Compare how ₹10,000/month grows at 12% p.a. until Age 60 depending on start age:'
        ],
        comparisonTable: {
          headers: ['Starting Age', 'Total Invested (to Age 60)', 'Corpus at Age 60 (12% p.a.)', 'Cost of Waiting'],
          rows: [
            ['Age 22 (38 yrs)', '₹45.6 Lakhs', '~₹8.88 Crore', 'Baseline (Maximum Time Leverage)'],
            ['Age 27 (33 yrs)', '₹39.6 Lakhs', '~₹4.85 Crore', '5-year delay costs ~₹4.03 Crore!'],
            ['Age 32 (28 yrs)', '₹33.6 Lakhs', '~₹2.62 Crore', '10-year delay cuts wealth by >70%'],
            ['Age 42 (18 yrs)', '₹21.6 Lakhs', '~₹75.8 Lakhs', 'Requires ~11× monthly SIP to catch Age 22']
          ]
        },
        callout: {
          type: 'warning',
          title: 'Compounding Works in Reverse on Debt!',
          text: 'Unpaid 42% APR credit card balances compound against you just as aggressively—doubling debt every ~1.7 years (72 ÷ 42) if left unpaid.'
        }
      }
    ],
    example: {
      scenario: 'Early Starter vs. Late Starter (Investing only 10 years vs. 28 years at 12% p.a.):',
      breakdown: [
        { label: 'Aarav (Age 22–32, then stops)', detail: 'Invests ₹5,000/month for ONLY 10 years (₹6.0 Lakhs total), then leaves it untouched until Age 60.' },
        { label: 'Vikram (Age 32–60)', detail: 'Invests ₹5,000/month continuously for 28 years (₹16.8 Lakhs total—almost 3× Aarav’s capital!).' },
        { label: 'Result at Age 60', detail: 'Aarav ends with ~₹2.69 Crore; Vikram ends with ~₹1.31 Crore! Starting early beat investing 2.8× more money later.' }
      ]
    },
    keyTerms: [
      { term: 'Principal vs Accrued Returns', definition: 'Principal is cash you contribute; accrued returns are profits reinvested to generate subsequent returns.' },
      { term: 'The Rule of 72', definition: 'Mental shortcut: divide 72 by annual percentage rate to estimate years required to double money (or halve value under inflation).' },
      { term: 'CAGR (Compound Annual Growth Rate)', definition: 'Smoothed annualized growth rate assuming profits compound steadily every year over a multi-year period.' },
      { term: 'Compounding Frequency', definition: 'Intervals at which interest credits to principal (daily, monthly, quarterly, annual)—higher frequency yields slightly higher effective yield.' },
      { term: 'Growth Option vs IDCW (Dividend)', definition: 'Choosing Growth Mutual Funds keeps all profits compounding inside NAV tax-efficiently rather than paying out taxable dividends.' }
    ],
    practicalTips: [
      'Start with whatever small sum you have at age 20–24 (even ₹1,000/month)—building the compounding runway early is priceless.',
      'Select the "Growth" option in mutual funds instead of "IDCW/Dividend" so gains stay compounded without premature tax drag.',
      'Use the Rule of 72 on inflation too: at 6% inflation, prices double every 12 years (72 ÷ 6)!',
      'Never interrupt long-term compounding prematurely for short-term wants—keep emergency buffers separate.'
    ],
    resources: [
      {
        title: 'Compound Interest Formula — Derivation & Solved Examples',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/maths/compound-interest-formula/',
        type: 'Article',
        description: 'Step-by-step mathematical formula, quarterly/monthly compounding variations, and worked numerical examples.'
      },
      {
        title: 'CAGR (Compound Annual Growth Rate) — Formula, Calculation & Uses',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/compound-annual-growth-rate-cagr-formula-calculation-uses/',
        type: 'Article',
        description: 'How investors calculate CAGR to compare mutual funds, FDs, and real estate fairly across periods.'
      },
      {
        title: 'Zerodha Varsity — Personal Finance Math (Part 1)',
        source: 'Zerodha Varsity',
        url: 'https://zerodha.com/varsity/chapter/personal-finance-math-part-1/',
        type: 'Chapter',
        description: 'Time value of money, compounding, and future value calculations applied to Indian personal finance.'
      },
      {
        title: 'AMFI Official Financial & SIP Calculators',
        source: 'AMFI (Mutual Funds Sahi Hai)',
        url: 'https://www.mutualfundssahihai.com/en/calculators',
        type: 'Interactive Tool',
        description: 'Official calculators to model SIP compounding, step-up growth, and retirement milestones.'
      }
    ],
    miniQuiz: {
      question: 'If you invest ₹50,000 in an instrument delivering an average 9% annual compound return, approximately how many years will it take to double to ₹1,00,000?',
      options: [
        'Approximately 8 years (72 ÷ 9)',
        'Approximately 25 years',
        'Exactly 1 year',
        'Money cannot double without active day trading'
      ],
      correctIndex: 0,
      explanation: 'Using the Rule of 72: 72 ÷ 9 = 8 years. Your ₹50,000 doubles to ₹1 Lakh in roughly 8 years.'
    },
    bonusQuestions: [
      {
        question: 'At 6% annual inflation, roughly how many years will it take for today’s ₹1,00,000 in living expenses to double to ₹2,00,000?',
        options: [
          'About 12 years (72 ÷ 6)',
          'About 60 years',
          'Expenses never double due to inflation',
          'About 2 years'
        ],
        correctIndex: 0,
        explanation: 'The Rule of 72 works on inflation too: 72 ÷ 6 = 12 years for living costs to roughly double.'
      }
    ]
  },
  {
    id: 'financial-goals',
    title: 'Setting & Achieving Financial Goals',
    icon: 'target',
    category: 'investing',
    categoryName: 'Investment Awareness',
    level: 'Intermediate',
    readTime: '7 min read',
    relatedCalcLabel: 'Model Goal Milestones in Calculators',
    summary: 'Turn vague wishes into inflation-adjusted SMART goals, map each horizon to the right asset mix, and rebalance smoothly before maturity.',
    learningObjectives: [
      'Convert vague wishes ("be rich") into Specific, Measurable, Achievable, Relevant, Time-bound (SMART) rupee targets.',
      'Calculate Inflation-Adjusted Future Cost for medium- and long-term milestones like higher education or retirement.',
      'Apply a glide-path rebalance 18–24 months before a goal date so a market crash never derails your deadline.'
    ],
    description: `Investing without a goal is like boarding a train without checking the destination—you end up panic-selling whenever headlines turn red. Goal-based financial planning links every rupee saved to a real life milestone, a specific future year, and an inflation-adjusted target corpus. Once you know the time horizon of a goal, selecting the right asset mix becomes straightforward and emotion-free.`,
    sections: [
      {
        heading: '1. Factoring Inflation Into Future Goals',
        paragraphs: [
          'If an MBA or engineering degree costs ₹12 Lakhs today and education inflation runs at 8% annually, waiting 10 years pushes that degree cost to nearly ₹26 Lakhs! Planning with today’s prices guarantees a shortfall.',
          'Always compute the Future Value (FV) of a goal first, then work backward to find the monthly SIP needed.'
        ],
        formula: {
          label: 'Inflation-Adjusted Future Goal Formula',
          expression: 'Future Goal Cost = Current Cost × (1 + Inflation Rate)^Years',
          example: '₹10,00,000 wedding/degree today at 7% inflation over 8 years -> ₹10L × (1.07)^8 ≈ ₹17,18,000.'
        }
      },
      {
        heading: '2. Goal-to-Instrument Horizon Mapping',
        paragraphs: [
          'Matching risk to timeline prevents the two classic mistakes: taking zero risk on a 20-year retirement goal (losing to inflation) or taking 100% equity risk on next year’s tuition fee (risking a 30% market dip).'
        ],
        comparisonTable: {
          headers: ['Goal Horizon', 'Examples', 'Recommended Asset Mix', 'Target Instruments'],
          rows: [
            ['Short-Term (0–3 Yrs)', 'Emergency fund, phone, bike, next-year tuition', '100% Fixed Income / Liquid', 'Savings, Sweep FD, RD, Liquid/Arbitrage Funds'],
            ['Medium-Term (3–7 Yrs)', 'Home down payment, car upgrade, higher studies', 'Balanced (30–50% Equity / 50–70% Debt)', 'Conservative/Aggressive Hybrid Funds, Short-Duration Debt + Index mix'],
            ['Long-Term (7+ Yrs)', 'Retirement (FIRE), child education, financial freedom', 'Growth (70–85% Equity / 15–30% Debt)', 'Nifty 50 / Flexi-cap Equity MFs, EPF, PPF, NPS']
          ]
        },
        callout: {
          type: 'tip',
          title: 'The 2-Year "Glide Path" De-Risking Rule',
          text: 'For any long-term equity goal (like a home down payment in Year 7), begin shifting funds gradually into a Liquid or Short-Term Debt Fund 18–24 months before you need the cash—locking in your gains safely.'
        }
      }
    ],
    example: {
      scenario: 'Converting a 6-Year Higher Education Goal into an Actionable Monthly Plan:',
      breakdown: [
        { label: 'Step 1 — SMART Goal Definition', detail: 'Target: Fund ₹15 Lakhs (in today’s value) for postgraduate study in 6 years.' },
        { label: 'Step 2 — Inflation Adjustment (7% p.a.)', detail: '₹15,00,000 × (1.07)^6 ≈ ₹22,51,000 needed at Year 6.' },
        { label: 'Step 3 — Portfolio & Glide Path', detail: 'Run a ₹23,500/month SIP in a Balanced Advantage / Hybrid Equity Fund (~10.5% expected CAGR), then shift gains to a Liquid Fund in Year 5.' }
      ]
    },
    keyTerms: [
      { term: 'SMART Financial Goal', definition: 'A concrete target that is Specific, Measurable, Achievable, Relevant, and Time-bound.' },
      { term: 'Time Horizon', definition: 'Exact number of years/months remaining until you must withdraw money for the milestone.' },
      { term: 'Inflation-Adjusted Target', definition: 'Projected future rupee cost of a goal accounting for annual price rises in education, housing, or healthcare.' },
      { term: 'Portfolio Rebalancing', definition: 'Periodically resetting asset weights (e.g., 70% Equity / 30% Debt) back to target after market rallies or drops.' },
      { term: 'Glide Path', definition: 'Gradually reducing equity exposure and moving to stable debt as a goal deadline approaches.' }
    ],
    practicalTips: [
      'Maintain separate SIPs or folios tagged per goal ("House Deposit", "Retirement")—you’ll be far less tempted to raid retirement funds for a car!',
      'Increase your goal SIPs by 10% every year ("Step-Up SIP") to reach targets ~30–40% faster.',
      'Rebalance your portfolio once a year (e.g., every birthday or April) rather than reacting to daily market news.',
      'Celebrate hitting intermediate milestones (25%, 50%, 75%) to sustain long-term discipline.'
    ],
    resources: [
      {
        title: 'Goal Planning — Official Investor Guide & Tools',
        source: 'AMFI (Mutual Funds Sahi Hai)',
        url: 'https://www.mutualfundssahihai.com/en/goal-planning',
        type: 'Official Guide',
        description: 'AMFI’s structured guide to mapping life goals to mutual fund horizons and inflation.'
      },
      {
        title: 'Portfolio Management — Concept, Objectives, Process & Types',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/portfolio-management-concept-objectives-process-and-types/',
        type: 'Article',
        description: 'How asset allocation, diversification, and periodic rebalancing keep goals on track.'
      },
      {
        title: 'Types of Mutual Funds — Choosing Schemes by Horizon',
        source: 'GeeksforGeeks',
        url: 'https://www.geeksforgeeks.org/finance/types-of-mutual-funds/',
        type: 'Article',
        description: 'Comprehensive classification of mutual funds by structure, asset class, and risk profile.'
      },
      {
        title: 'Zerodha Varsity — Personal Finance Background & Orientation',
        source: 'Zerodha Varsity',
        url: 'https://zerodha.com/varsity/chapter/background-and-orientation/',
        type: 'Chapter',
        description: 'Why every financial decision starts with personal goals, cash-flow timelines, and realistic return expectations.'
      }
    ],
    miniQuiz: {
      question: 'Which investment instrument is best suited for a short-term financial goal you must achieve within 12 months (e.g. paying annual college fees)?',
      options: [
        'A high-volatility cryptocurrency or single tech stock',
        'A capital-safe, liquid Fixed Deposit, Bank Savings, or Liquid Fund',
        'Buying long-term agricultural land',
        'A 15-year lock-in retirement scheme'
      ],
      correctIndex: 1,
      explanation: 'Short-term goals (under 1–2 years) must prioritize safety and liquidity so market fluctuations never jeopardize urgent obligations.'
    },
    bonusQuestions: [
      {
        question: 'If you have been investing in equity funds for a home down payment 7 years away, what should you do when you are 18 months away from buying?',
        options: [
          'Double down on small-cap equities for one last quick gain',
          'Gradually shift the accumulated corpus into safer Liquid or Short-Term Debt funds (a Glide Path)',
          'Withdraw everything into a 42% credit card limit',
          'Ignore the timeline completely'
        ],
        correctIndex: 1,
        explanation: 'A Glide Path protects accumulated wealth from a sudden 20–30% stock market correction right before your goal deadline.'
      }
    ]
  }
];
