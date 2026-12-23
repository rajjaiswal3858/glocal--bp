// All site copy that is reused in more than one place.

const services = [
  {
    slug: 'custom-ai-development', icon: 'code', visual: 'custom', name: 'Custom AI Development',
    short: 'Software designed around your workflow, with AI where it earns its place.',
    title: 'Custom AI software, <span class="g">built around your work</span>',
    lead: 'When an off-the-shelf tool almost fits, the gap becomes manual work. We design and build AI applications that match how your team already operates.',
    build: [
      ['Internal AI applications', 'Tools for underwriting, planning, research or review, with your rules and terminology built in.'],
      ['AI features in your product', 'Search, summaries, recommendations and assistants added to software you already sell.'],
      ['Proofs of concept', 'A small working version on your real data, so you can judge the idea before funding it.'],
    ],
    steps: ['Map the workflow and agree what a good result looks like', 'Prototype the riskiest part first, on real examples', 'Build, test and release in small increments'],
    fit: ['Your process is a competitive advantage', 'Existing tools need too many workarounds', 'Data cannot leave your environment'],
    faq: [['Do we need our data in order first?', 'Not all of it. We start with the data one use case needs and flag any gaps during discovery.'], ['Can you work with our existing codebase?', 'Yes. We can add AI features to an existing application or build a separate service that connects to it.']],
  },
  {
    slug: 'ai-agent-development', icon: 'agent', visual: 'agent', name: 'AI Agent Development',
    short: 'Agents that complete multi-step tasks in your systems and ask when unsure.',
    title: 'AI agents that <span class="g">finish the task</span>',
    lead: 'An agent reads the request, gathers what it needs, takes action in your systems and hands over to a person when the decision calls for one.',
    build: [
      ['Task agents', 'Handle a defined job end to end, such as triaging tickets or preparing a quote.'],
      ['Multi-agent workflows', 'Several specialised agents that pass work between them, with each step logged.'],
      ['Voice and chat agents', 'Conversational agents that answer questions, book appointments and update records.'],
    ],
    steps: ['Define the job, the tools and the limits', 'Test against past cases, including the awkward ones', 'Launch with human approval, then widen autonomy step by step'],
    fit: ['The task spans several systems', 'Rules alone cannot cover the exceptions', 'People spend time gathering, not deciding'],
    faq: [['How do you stop an agent doing the wrong thing?', 'Agents get only the permissions the job needs. Sensitive actions wait for approval, and every step is recorded so it can be reviewed.'], ['What happens when it is not confident?', 'It stops and passes the case to a person, along with the context it has already gathered.']],
  },
  {
    slug: 'generative-ai', icon: 'spark', visual: 'knowledge', name: 'Generative AI Solutions',
    short: 'Assistants and content tools that answer from your own knowledge.',
    title: 'Generative AI, <span class="g">grounded in your knowledge</span>',
    lead: 'We connect language models to your documents and data, so answers come from your sources and show where they were found.',
    build: [
      ['Knowledge assistants', 'Ask a question in plain language and get an answer with links to the source.'],
      ['Drafting tools', 'First drafts of proposals, reports and replies that follow your templates and tone.'],
      ['Document understanding', 'Read contracts, forms and reports, then pull out the fields you need.'],
    ],
    steps: ['Choose the sources and set who can see what', 'Build retrieval and measure answer quality', 'Add feedback so weak answers get fixed'],
    fit: ['Knowledge is spread over many documents', 'Teams answer the same questions repeatedly', 'Writing starts from a blank page each time'],
    faq: [['Will it make things up?', 'Any language model can. We reduce the risk by grounding answers in your sources, citing them, and testing on questions with known answers.'], ['Which model do you use?', 'It depends on quality, cost, speed and where your data may be processed. We compare options on your own examples.']],
  },
  {
    slug: 'ai-automation', icon: 'flow', visual: 'docs', name: 'AI Automation',
    short: 'Remove repeat work from processes that rules-based tools cannot handle.',
    title: 'Automate the work <span class="g">rules can’t reach</span>',
    lead: 'Traditional automation breaks when inputs vary. AI can read an unusual invoice or a messy email, so more of the process runs without retyping.',
    build: [
      ['Document processing', 'Turn invoices, claims and forms into structured, validated records.'],
      ['Inbox and ticket routing', 'Classify each request, add context and send it to the right team.'],
      ['Back-office workflows', 'Connect approvals, updates and notifications between the systems you use.'],
    ],
    steps: ['Measure how the process runs today', 'Automate the common path and route exceptions to people', 'Extend coverage as results hold up'],
    fit: ['Staff copy data between systems', 'Inputs arrive in many formats', 'Backlogs grow with volume'],
    faq: [['Do we have to replace our systems?', 'No. Automation usually sits between the systems you have and connects through their APIs.'], ['How are exceptions handled?', 'Anything unclear goes to a review queue with the reason shown, so a person can decide quickly.']],
  },
  {
    slug: 'machine-learning', icon: 'chart', visual: 'forecast', name: 'Machine Learning',
    short: 'Forecasting, scoring and detection models trained on your history.',
    title: 'Machine learning for <span class="g">better predictions</span>',
    lead: 'Your historical data holds patterns people cannot see at scale. We build models that turn them into forecasts, scores and early warnings.',
    build: [
      ['Forecasting', 'Estimate demand, workload or cash flow, with a range that shows the uncertainty.'],
      ['Scoring and classification', 'Rank leads, risks or cases so attention goes where it matters.'],
      ['Anomaly detection', 'Spot unusual transactions, readings or behaviour as they happen.'],
    ],
    steps: ['Set a simple baseline to beat', 'Train and compare models on held-out data', 'Monitor in production and retrain when patterns shift'],
    fit: ['You have historical records with outcomes', 'Decisions repeat often enough to learn from', 'Small accuracy gains are worth money'],
    faq: [['How much data do we need?', 'It varies by problem. An early data review tells you whether a model is realistic before you commit to one.'], ['Can we see why a model made a prediction?', 'Often, yes. Where explanations matter, we favour models and tools that show which factors drove the result.']],
  },
  {
    slug: 'data-engineering-analytics', icon: 'data', visual: 'pipeline', name: 'Data Engineering and Analytics',
    short: 'Reliable pipelines and clear reporting, ready for AI to use.',
    title: 'Data your team and <span class="g">your AI can trust</span>',
    lead: 'AI is only as useful as the data behind it. We bring scattered sources together, check their quality and make them easy to use.',
    build: [
      ['Data pipelines', 'Scheduled or real-time flows from your applications into one governed place.'],
      ['Warehouses and lakehouses', 'A structure that supports reporting today and machine learning later.'],
      ['Dashboards and analytics', 'Shared definitions and reports that answer the questions people ask.'],
    ],
    steps: ['Trace where key numbers come from', 'Build pipelines with automated quality checks', 'Publish data with owners and definitions'],
    fit: ['Reports disagree with each other', 'Analysts spend their time cleaning data', 'AI projects stall on access to data'],
    faq: [['Should we fix data before starting AI?', 'You can do both. We prepare the data a first use case needs, then reuse that foundation for the next one.'], ['Do you work with cloud platforms?', 'Yes. We design for the cloud and data platform you already use where that makes sense.']],
  },
  {
    slug: 'ai-consulting-integration', icon: 'compass', visual: 'roadmap', name: 'AI Consulting and Integration',
    short: 'Decide what to build, then fit it into the systems you already run.',
    title: 'Know what to build, <span class="g">then make it fit</span>',
    lead: 'We help you choose the AI projects worth doing, plan them in a sensible order and connect them to the tools your team uses daily.',
    build: [
      ['Opportunity assessment', 'A ranked list of use cases, scored on value, effort and risk.'],
      ['AI roadmap', 'A sequence of projects with owners, dependencies and decision points.'],
      ['Systems integration', 'AI connected to your CRM, ERP, helpdesk and data platform.'],
    ],
    steps: ['Interview the people who do the work', 'Score the options together', 'Plan the first project in enough detail to start'],
    fit: ['There are many ideas and no order', 'Pilots work but never reach production', 'You need an outside technical view'],
    faq: [['Will you tell us if AI is the wrong answer?', 'Yes. Some problems are better solved with a simpler rule, a report or a process change.'], ['Can we take the roadmap to another team?', 'The roadmap is written so that any capable team can follow it.']],
  },
];

// Home page services section: longer text, link label and tags for each service, by slug.
const servicesDeck = {
  'custom-ai-development': { desc: 'Software designed around your workflow, with AI where it earns its place and clear human review where it matters.', cta: 'Explore Custom AI Development', tags: ['Code review', 'Agent tasks', 'Human in the loop'] },
  'ai-agent-development': { desc: 'Agents that gather context, prepare drafts, and follow your team’s rules—pausing for approval on sensitive steps.', cta: 'Explore AI Agent Development', tags: ['Production ready', 'Custom build'] },
  'generative-ai': { desc: 'Document Q&amp;A, knowledge assistants, and structured drafting grounded in your own company files with clear sources.', cta: 'Explore Generative AI Solutions', tags: ['Source citations', 'Production ready'] },
  'ai-automation': { desc: 'Connect your inbox, spreadsheets, and internal tools so repetitive preparation runs automatically with audit logs.', cta: 'Explore AI Automation', tags: ['Workflow rules', 'Audit ready'] },
  'machine-learning': { desc: 'Forecasting, classification, and anomaly detection built on your historical data—measured against clear baselines.', cta: 'Explore Machine Learning', tags: ['Demand forecast', 'Baseline tested'] },
  'data-engineering-analytics': { desc: 'Clean, unified data pipelines and practical dashboards so both your team and your AI systems work from reliable facts.', cta: 'Explore Data Engineering', tags: ['Clean pipelines', 'Single source'] },
  'ai-consulting-integration': { desc: 'Practical scoping, readiness checks, and integration into existing software—starting with the smallest useful build.', cta: 'Explore AI Consulting', tags: ['Clear roadmap', 'Team enablement'] },
};

const industries = [
  { id: 'healthcare', icon: 'heart', visual: 'docs', name: 'Healthcare', short: 'Less paperwork around care.',
    items: ['Patient intake', 'Document summaries', 'Appointment support'],
    text: 'Clinical and admin teams lose hours to forms, records and scheduling. AI can prepare that work for review, while clinicians keep every care decision.',
    care: 'Access controls, audit trails and human review are designed in from the start.' },
  { id: 'finance', icon: 'bank', visual: 'agent', name: 'Finance', short: 'Faster reviews with a clear record.',
    items: ['Document checks', 'Risk scoring', 'Service assistants'],
    text: 'Finance teams handle large volumes of documents under strict rules. AI can gather evidence, compare it with policy and flag what needs a closer look.',
    care: 'Each output links to its source, so reviewers can see how it was reached.' },
  { id: 'retail', icon: 'bag', visual: 'forecast', name: 'Retail and E-commerce', short: 'The right stock and the right answer.',
    items: ['Demand forecasting', 'Product search', 'Customer support'],
    text: 'Demand moves quickly and shoppers expect instant answers. AI helps plan stock, improve product discovery and resolve routine questions.',
    care: 'Forecasts show a range, so planners know when to use their own judgement.' },
  { id: 'real-estate', icon: 'building', visual: 'knowledge', name: 'Real Estate', short: 'Quicker answers from every document.',
    items: ['Lease abstraction', 'Market research', 'Enquiry handling'],
    text: 'Key facts sit inside leases, surveys and reports. AI can extract and compare them, and respond to property enquiries at any hour.',
    care: 'Extracted terms are shown beside the original clause for checking.' },
  { id: 'education', icon: 'cap', visual: 'custom', name: 'Education', short: 'More time for teaching.',
    items: ['Student support', 'Course content', 'Admin workflows'],
    text: 'Staff answer the same questions every term and prepare materials by hand. AI can handle routine queries and draft content for educators to refine.',
    care: 'Educators approve content before it reaches students.' },
  { id: 'technology', icon: 'chip', visual: 'pipeline', name: 'Technology', short: 'AI features your users will keep.',
    items: ['Product copilots', 'Support agents', 'Engineering tools'],
    text: 'Software companies need AI features that are dependable at scale. We help design, evaluate and ship them alongside your product team.',
    care: 'Cost, speed and quality are measured before and after each release.' },
];

const solutions = [
  { id: 'knowledge-assistant', icon: 'search', visual: 'knowledge', service: 'generative-ai', name: 'Company knowledge assistant', problem: 'People can’t find the answer', text: 'Staff ask a question and get a short answer from your policies, manuals and past work, with links to the source.', points: ['Respects existing document permissions', 'Shows sources with every answer', 'Collects feedback on weak answers'] },
  { id: 'document-processing', icon: 'doc', visual: 'docs', service: 'ai-automation', name: 'Document processing', problem: 'Someone retypes every document', text: 'Invoices, claims, contracts and forms become clean records in your system. Unclear fields go to a person.', points: ['Reads varied layouts', 'Checks values against your rules', 'Sends exceptions to a review queue'] },
  { id: 'customer-support', icon: 'chat', visual: 'agent', service: 'ai-agent-development', name: 'Customer support agent', problem: 'The queue never gets shorter', text: 'An agent resolves routine requests, looks up orders or accounts, and hands complex cases to your team with a summary.', points: ['Works in chat, email or voice', 'Takes approved actions in your systems', 'Escalates with full context'] },
  { id: 'forecasting', icon: 'chart', visual: 'forecast', service: 'machine-learning', name: 'Forecasting and planning', problem: 'Plans rely on last year plus a guess', text: 'Models learn from your history and outside signals, then give planners a forecast with a realistic range.', points: ['Compares against your current method', 'Shows uncertainty, not just one number', 'Updates as new data arrives'] },
  { id: 'unified-data', icon: 'data', visual: 'pipeline', service: 'data-engineering-analytics', name: 'Unified data foundation', problem: 'Every report shows a different number', text: 'Data from your key systems lands in one place, with quality checks and shared definitions.', points: ['One definition for each metric', 'Automated quality checks', 'Ready for reporting and AI'] },
];

const process = [
  { icon: 'search', visual: 'roadmap', name: 'Discovery', text: 'We learn how the work gets done today, where time is lost and what data exists.', out: 'You get: a shared problem statement and success measures' },
  { icon: 'compass', visual: 'pipeline', name: 'Strategy', text: 'We compare options by value, effort and risk, including the option not to use AI.', out: 'You get: a recommended approach and delivery plan' },
  { icon: 'code', visual: 'custom', name: 'Design and development', text: 'We build in short cycles on real examples, so you see working software early.', out: 'You get: regular demos and a tested build' },
  { icon: 'flow', visual: 'agent', name: 'Integration', text: 'We connect the solution to your systems, sign-in and permissions.', out: 'You get: AI inside the tools your team already uses' },
  { icon: 'rocket', visual: 'guard', name: 'Deployment', text: 'We release to a small group first, with monitoring and a way to roll back.', out: 'You get: a controlled launch and team training' },
  { icon: 'loop', visual: 'evals', name: 'Continuous optimization', text: 'We review quality, cost and feedback, then improve what matters most.', out: 'You get: a system that keeps pace with your business' },
];

const reasons = [
  { icon: 'target', visual: 'roadmap', name: 'Business-focused AI', text: 'Every project starts with a business measure. If the AI doesn’t move it, we change course.' },
  { icon: 'code', visual: 'custom', name: 'Custom development', text: 'We design for your process, data and users instead of forcing them into a template.' },
  { icon: 'layers', visual: 'pipeline', name: 'Scalable architecture', text: 'Modular services let you swap a model or add a use case without starting again.' },
  { icon: 'flow', visual: 'agent', name: 'Automation expertise', text: 'We combine agents, rules and human approval, and use each where it works best.' },
  { icon: 'chip', visual: 'evals', name: 'Technical depth', text: 'Data, models, software and testing are handled together, so nothing falls between teams.' },
];

const engagement = [
  { icon: 'team', name: 'Dedicated development team', text: 'AI engineers and specialists who work with your team on a continuing roadmap.', best: 'Best for ongoing product work', points: ['Works in your tools and rituals', 'Mix of skills adjusts over time', 'Shared backlog and priorities'], cta: 'Build a team' },
  { icon: 'rocket', name: 'AI development project', text: 'A defined solution delivered from discovery to launch, with agreed milestones.', best: 'Best for a clear use case', points: ['Scope and success measures upfront', 'Working software at each milestone', 'Handover and documentation'], cta: 'Start a project' },
  { icon: 'compass', name: 'Consulting and integration', text: 'Focused help to choose the right use cases or connect AI to existing systems.', best: 'Best for deciding what’s next', points: ['Opportunity assessment', 'Architecture and vendor review', 'Integration with your stack'], cta: 'Get advice' },
];

// Example projects. Deliberately labelled as illustrative wherever they appear:
// no client names, no results. Replace with approved case studies.
const examples = [
  { slug: 'invoice-automation', visual: 'docs', tag: 'AI Automation', service: 'ai-automation', name: 'Invoice handling for a finance team', nick: 'Invoice handling', area: 'Finance workflow', short: 'Read supplier invoices, match them to orders and queue only the exceptions.',
    situation: 'Invoices arrive as PDFs, scans and emails in dozens of layouts. Staff type the details into the finance system and chase mismatches by email.',
    approach: ['Extract supplier, amounts and line items from each document', 'Match against purchase orders using the team’s own tolerance rules', 'Post clean matches for approval and send the rest to a review queue'],
    measure: ['Share of invoices needing no retyping', 'Field accuracy on a checked sample', 'Time from receipt to approval'], stack: ['Document AI', 'Language model', 'ERP integration', 'Review queue'] },
  { slug: 'support-agent', visual: 'agent', tag: 'AI Agents', service: 'ai-agent-development', name: 'Support agent for an online retailer', nick: 'Support agent', area: 'Retail support', short: 'Resolve routine order questions and pass complex ones to the team with a summary.',
    situation: 'Most tickets ask where an order is or how to return it. Agents check three systems to reply, and urgent cases wait in the same queue.',
    approach: ['Connect the agent to order, delivery and returns systems', 'Let it act on low-risk requests within set limits', 'Escalate everything else with the history already gathered'],
    measure: ['Requests resolved without a handover', 'Customer satisfaction by ticket type', 'Errors found in weekly reviews'], stack: ['Agent framework', 'Helpdesk integration', 'Order API', 'Evaluation suite'] },
  { slug: 'lease-assistant', visual: 'knowledge', tag: 'Generative AI', service: 'generative-ai', name: 'Lease assistant for a property team', nick: 'Lease assistant', area: 'Portfolio clause extraction', short: 'Ask questions across a lease portfolio and see the exact clause behind each answer.',
    situation: 'Answers about break clauses, rent reviews and obligations mean opening long PDFs one at a time. Knowledge sits with a few experienced people.',
    approach: ['Index leases and amendments with their permissions intact', 'Answer in plain language with links to the source clause', 'Test against questions the team has already answered'],
    measure: ['Answer accuracy on a fixed question set', 'Time taken to find a clause', 'Questions the assistant correctly declines'], stack: ['Vector search', 'Language model', 'Document store', 'Single sign-on'] },
  { slug: 'demand-forecast', visual: 'forecast', tag: 'Machine Learning', service: 'machine-learning', name: 'Demand forecast for a multi-site business', nick: 'Demand forecast', area: 'Multi-site planning', short: 'Give planners a weekly forecast with a range they can plan around.',
    situation: 'Each site plans in its own spreadsheet. Promotions and seasonality are adjusted by feel, so some sites overstock while others run out.',
    approach: ['Combine sales, calendar and promotion data', 'Compare several models with the current method', 'Show the forecast, its range and the main drivers'],
    measure: ['Forecast error against today’s method', 'Stockouts and excess by site', 'How often planners override the forecast'], stack: ['Data pipeline', 'Time-series models', 'Dashboard', 'Drift monitoring'] },
];

const tech = [
  ['Models and AI', ['Large language models', 'Open-weight models', 'Retrieval (RAG)', 'Fine-tuning', 'Computer vision', 'Speech']],
  ['Engineering', ['Python', 'TypeScript', 'React', 'Node.js', 'REST and GraphQL', 'Containers']],
  ['Data and cloud', ['AWS', 'Microsoft Azure', 'Google Cloud', 'PostgreSQL', 'Vector databases', 'Data pipelines']],
];

const faqs = [
  ['Where should we start with AI?', 'Start with one process that is frequent, costly and easy to measure. A short discovery phase tells you whether AI fits and what it would take.'],
  ['How long does a project take?', 'It depends on scope, data and integrations. We agree milestones after discovery, and aim to show a working version early instead of saving everything for the end.'],
  ['Can you work with our existing systems?', 'Yes. Most projects connect to tools already in use, such as a CRM, ERP, helpdesk or data warehouse.'],
  ['How do you handle sensitive data?', 'We agree where data can be processed, who can access it and how long it is kept before development begins. The design then follows those rules.'],
  ['What happens after launch?', 'AI systems need care. We can monitor quality and cost with you, or hand over to your team with documentation and training.'],
];

const articles = [
  { slug: 'choose-your-first-ai-use-case', icon: 'target', visual: 'roadmap', tag: 'AI strategy', read: '4 min read', name: 'How to choose your first AI use case', short: 'Four questions that separate a useful first project from an expensive demo.',
    body: `<p>The first AI project sets expectations for every one that follows. Pick something too ambitious and it stalls. Pick something trivial and nobody notices when it works. These four questions help you find the middle.</p>
<h2>Does it happen often?</h2><p>A task that runs hundreds of times a month gives you enough examples to test against and enough volume for savings to matter. A yearly task rarely offers either, however painful it is.</p>
<h2>Can you tell when it’s done well?</h2><p>You need a way to judge the output. Past cases with known answers are ideal. If two experts would disagree on the right result, settle that first, because no model can meet a standard that hasn’t been defined.</p>
<h2>What happens when it’s wrong?</h2><p>Every AI system makes mistakes. Look for a process where an error is easy to spot and cheap to fix, or where a person already reviews the result. Save the high-stakes decisions for later.</p>
<h2>Is the data within reach?</h2><p>Check that the information exists, that you’re allowed to use it and that someone can get you access. Many projects lose more time here than in development.</p>
<h2>Score your shortlist</h2><p>List five to ten candidates and rate each one from 1 to 5 on all four questions. Discuss any score where people differ by two or more. That conversation is often more useful than the total.</p><p>Then take the top candidate and write one sentence: “We will know this worked when…” If you can finish it with a number you already track, you have your first project.</p>` },
  { slug: 'chatbot-automation-or-agent', icon: 'agent', visual: 'agent', tag: 'AI agents', read: '4 min read', name: 'Chatbot, automation or agent?', short: 'The three are often confused. Here is how to tell which one your problem needs.',
    body: `<p>“We need an AI agent” can mean three different things. The right choice depends on how predictable the work is and whether something has to happen at the end of it.</p>
<h2>Automation follows a fixed path</h2><p>If you can draw the process as a flowchart and the inputs are consistent, use automation. It’s cheaper, faster and easier to test. AI can still help with one step, such as reading a document, while ordinary rules handle the rest.</p>
<h2>A chatbot answers questions</h2><p>If people need information, a chatbot or knowledge assistant is enough. It finds the answer and explains it. It doesn’t change anything in your systems, which keeps the risk low.</p>
<h2>An agent decides what to do next</h2><p>Use an agent when the steps vary from case to case. It chooses which tool to use, looks at the result and picks the next step. That flexibility handles exceptions well, but it needs tighter limits and more testing.</p>
<h2>A quick test</h2><ul><li>Same steps every time? Automation.</li><li>Only needs an answer? Chatbot.</li><li>Different steps each time, ending in an action? Agent.</li></ul>
<h2>Start with the simplest option</h2><p>Many good systems combine all three. Begin with the simplest one that solves the problem, and add autonomy only where the simple version falls short.</p>` },
  { slug: 'retrieval-augmented-generation-explained', icon: 'search', visual: 'knowledge', tag: 'Generative AI', read: '5 min read', name: 'RAG explained without the jargon', short: 'How an AI assistant can answer from your documents, and where it goes wrong.',
    body: `<p>A language model knows what it learned in training. It doesn’t know your refund policy. Retrieval-augmented generation, or RAG, closes that gap by finding relevant passages in your documents and giving them to the model along with the question.</p>
<h2>How it works</h2><ol><li>Your documents are split into passages and indexed by meaning.</li><li>When someone asks a question, the system finds the closest passages.</li><li>The model writes an answer from those passages and cites them.</li></ol>
<p>Update a document and the answers change with it. There’s no need to retrain the model.</p>
<h2>Where it goes wrong</h2><p>Most poor answers are search problems. If the right passage isn’t found, the model has nothing good to work with. Common causes are outdated files, scanned pages with no readable text, and tables split across passages.</p>
<h2>What to get right</h2><ul><li><strong>Sources.</strong> Choose fewer, better documents and give each an owner.</li><li><strong>Permissions.</strong> People should only get answers from files they can already open.</li><li><strong>Refusals.</strong> “I couldn’t find that” is better than a confident guess.</li><li><strong>Testing.</strong> Keep a set of real questions with agreed answers, and rerun it after every change.</li></ul>
<h2>When RAG isn’t the answer</h2><p>RAG is good at finding and explaining. It’s poor at counting. “How many contracts expire in March?” is a database question, so extract the dates into a table first.</p>` },
  { slug: 'data-readiness-checklist', icon: 'data', visual: 'pipeline', tag: 'Data', read: '3 min read', name: 'A data readiness checklist for AI', short: 'Eight checks to run before you start building, and what to do if one fails.',
    body: `<p>You don’t need perfect data to start with AI. You need the right data for one use case. Run these checks on that narrow slice before you look at anything wider.</p>
<h2>Access</h2><ul><li>You know which systems hold the data.</li><li>You’re permitted to use it for this purpose.</li><li>It can be reached through an export, API or database connection.</li></ul>
<h2>Quality</h2><ul><li>Important fields are filled in most of the time.</li><li>The same thing is recorded in the same way across teams.</li><li>You can explain the odd values.</li></ul>
<h2>Usefulness</h2><ul><li>There are past examples with known outcomes.</li><li>The data still reflects how the business works today.</li></ul>
<h2>If a check fails</h2><p>One or two gaps are normal, and many can be fixed as part of the project. If access or permission is missing, sort that out first. If there are no past outcomes, start recording them now and choose a use case that doesn’t depend on prediction in the meantime.</p>
<p>Finally, name an owner. Data without one tends to drift, and the AI built on it drifts too.</p>` },
];

module.exports = { services, servicesDeck, industries, solutions, process, reasons, engagement, examples, tech, faqs, articles };
