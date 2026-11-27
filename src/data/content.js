// All website text lives here. Edit this file to update the site; no layout code needs to change.

export const profile = {
  name: 'Mohan M',
  initials: 'MM',
  title: 'Zoho Developer, Business Automation',
  status: 'Open to Zoho developer roles and projects',
  email: 'mohan5mahesh@gmail.com',
  phone: '+91 80982 54785',
  phoneLink: '+918098254785',
  location: 'Salem / Coimbatore, Tamil Nadu',
  resume: 'Mohan_M_Resume.pdf',
  // SAMPLE LINKS: replace with your real profile addresses
  linkedin: 'https://www.linkedin.com/in/your-profile-name',
  github: 'https://github.com/your-username',
  // Shows a small 'sample screens' note under Projects. Set to false once you add real screenshots.
  showSampleNote: true,
  facts: [
    ['Current role', 'Zoho Developer, Maduras Herbals'],
    ['Experience', 'Nearly 5 years (since Dec 2021)'],
    ['Location', 'Salem / Coimbatore, Tamil Nadu'],
    ['Education', 'B.E. Electronics & Communication, 2019'],
  ],
  apps: ['creator', 'crm', 'books', 'inventory', 'zia', 'mcp'],
  tags: ['Automation', 'Integrations'],
}

export const results = [
  { value: '70%+', bold: 'less manual data entry', rest: 'for clients, after linking their apps', color: 'red' },
  { value: '<5 min', bold: 'to create an invoice', rest: 'that used to take 1–2 days', color: 'blue' },
  { value: '500+', bold: 'people use', rest: 'business apps I delivered', color: 'amber' },
  { value: '40%', bold: 'fewer enquiry calls', rest: 'after building a parent self-service portal', color: 'green' },
]

export const services = [
  { icon: 'app', color: 'red', title: 'Build custom business apps', text: 'Apps made for how a team really works, such as production records, approvals and task tracking.', example: 'A production app that tracks formulas, work orders and product batches.' },
  { icon: 'link', color: 'blue', title: 'Connect systems', text: 'Sales, accounts, stock and shipping share information, so nobody types the same thing twice.', example: 'Customer orders flow from the website shop into stock and accounts automatically.' },
  { icon: 'auto', color: 'amber', title: 'Automate repetitive work', text: 'Routine jobs like invoices, reminders and stock updates run on their own.', example: 'Invoices that took 1–2 days are now created in under 5 minutes.' },
  { icon: 'chart', color: 'green', title: 'Give managers clear dashboards', text: 'One screen shows targets, progress and what needs attention today.', example: 'Each salesperson sees their monthly target and follow-ups due.' },
  { icon: 'ai', color: 'blue', title: 'Bring AI into daily work', text: 'AI assistants that read live business data, so staff can ask questions in plain words.', example: 'Staff ask Claude about customers, sales and stock straight from Zoho through Zoho MCP. I also build AI features with Zia AI Studio.' },
]

export const jobs = [
  {
    title: 'Zoho Developer', when: 'Aug 2026 – Present',
    org: 'Maduras Herbals Private Limited, herbal products manufacturer',
    summary: "I run the company's whole Zoho setup: production, stock, sales, customer support and shipping, all connected.",
    wins: [
      'Production now updates stock on its own, and every product batch can be traced back to its raw materials.',
      "Sales managers see each salesperson's monthly target and progress on one screen.",
      'Customers can check their parcel status in the website chat, without calling.',
      'Customer complaints become team tasks, and the customer gets a reply automatically when the task is done.',
      'Staff can ask an AI assistant about customers, sales and stock in plain words, through Zoho MCP.',
    ],
    techGroups: [
      { title: 'Manufacturing & inventory', color: 'red', items: ['Maintain and extend the main Creator app (40+ forms, 48 reports)', 'Work Orders: raw-material use and WIP / Finished Goods adjustments', 'FIFO batch selection, purchase-receipt batches, Credit Note adjustments', 'Combo products auto-assembled on invoice, with batch and expiry', 'Bulk batch and price sync into Creator; Books customer and vendor sync'] },
      { title: 'CRM, sales & support', color: 'blue', items: ['Zoho Forms to CRM leads, with assignment rules', 'CRM widgets: Sales Team and Customer Support dashboards, Monthly Targets', 'Zoho Desk tickets converted to Creator tasks, with automatic replies', 'Buying-pattern follow-up design for 4,390+ customers and 5,711+ invoices'] },
      { title: 'Shipping, e-commerce & AI', color: 'amber', items: ['SalesIQ bot with live Shipway tracking', 'Email and WhatsApp shipping notices through n8n', 'Shopify and Zoho sync for orders, stock and products', 'Task, Time Tracker, Attendance and Salary apps in Creator', 'Claude AI connected to Zoho Inventory, Books, CRM and Creator through Zoho MCP', 'AI features built with Zoho Zia AI Studio'] },
    ],
  },
  {
    title: 'Zoho Developer', when: 'Jan 2025 – Aug 2026',
    org: 'Zocoden Technologies, Coimbatore (Zoho consulting firm)',
    summary: 'I built Zoho solutions for client businesses in real estate and food & beverage.',
    wins: ["Cut manual data entry by more than 70% by linking clients' apps.", 'Set up automatic invoices and account statements for 200+ customers every month.'],
    tech: ['Customised Zoho CRM modules and automated workflows end to end.', 'Built Zoho Creator apps linked to CRM using custom buttons and Deluge scripts.', 'Configured Zoho Books invoicing automation and scheduled statements of account.'],
  },
  {
    title: 'Senior Software Developer', when: 'Dec 2021 – Dec 2024',
    org: 'Yaali Bizappln Solutions, Chennai',
    summary: 'I built and delivered business apps for a school and a door company.',
    wins: ['Delivered two apps used by more than 500 people.', 'Built a parent portal that cut enquiry calls to school staff by about 40%.', 'Made invoice processing 60% faster.'],
    tech: ['Two production Zoho Creator applications: fee management and quote management.', 'Parent Portal built with HTML, CSS, JavaScript and AngularJS.', 'Creator integrated with Zoho CRM and Zoho Analytics to automate sales orders.', '5+ Zoho Analytics dashboards for sales and payment metrics.'],
  },
]

export const projects = [
  { group: 'maduras', who: 'Maduras Herbals', color: 'red', title: 'Production & batch tracking', problem: 'Raw materials and product batches were tracked by hand, so it was hard to know which batch went into which product.', did: 'Built a system that deducts raw materials when products are made, uses the oldest stock first, and gives every product a batch number and expiry date.', result: 'Every product can be traced back to its raw materials.', tools: 'Zoho Creator, Inventory, Books, Deluge',
    images: [{ src: 'screens/production.svg', alt: 'Work order screen: raw materials used from the oldest batch first, with the new batch number and expiry date' }] },
  { group: 'maduras', who: 'Maduras Herbals', color: 'blue', title: 'Sales & support dashboards', problem: "Managers couldn't see sales targets and progress in one place, and support requests were tracked separately from team tasks.", did: "Built CRM dashboards with each salesperson's monthly target and follow-ups, and linked support tickets to team tasks with automatic customer replies.", result: 'One screen per salesperson, and no support request is forgotten.', tools: 'Zoho CRM, Desk, Creator, Analytics',
    images: [{ src: 'screens/sales.svg', alt: 'Sales dashboard: monthly target vs achieved for each salesperson, and customers to call today' }, { src: 'screens/support.svg', alt: 'A support ticket becomes a team task, and the customer gets an automatic reply when it is done' }] },
  { group: 'maduras', who: 'Maduras Herbals', color: 'amber', title: 'Order-tracking chat bot', problem: 'Customers kept calling to ask where their parcel was.', did: 'Built a website chat bot: the customer types an order number and sees live courier status. Shipping emails and WhatsApp messages go out automatically.', result: 'Customers can check delivery status themselves, any time.', tools: 'Zoho SalesIQ, Inventory, Shipway, n8n',
    images: [{ src: 'screens/tracking.svg', alt: 'Website chat bot showing live parcel status after the customer enters an order number' }] },
  { group: 'client', who: 'Zocoden client', color: 'ink', title: 'EER Relocation', problem: 'Confirmed deals had to be re-entered by hand to start relocation jobs and billing.', did: 'Linked CRM to Creator so a confirmed deal creates the job, and automated invoices and bills in Books.', result: 'Billing time cut by about 50%.', tools: 'Zoho CRM, Creator, Books, Deluge' },
  { group: 'client', who: 'Zocoden client', color: 'ink', title: 'Almarina Investment Real Estate', problem: 'Invoices for property deals were prepared by hand.', did: 'Linked CRM deals to Books, mapping 15+ deal fields into three branded invoice templates.', result: 'Invoices now take under 5 minutes instead of 1–2 days.', tools: 'Zoho CRM, Books, Deluge' },
  { group: 'client', who: 'Zocoden client', color: 'ink', title: 'Bella Coffee statements', problem: 'Staff prepared account statements for unpaid customers manually.', did: 'Scheduled automatic statements on the 15th and 30th of each month, with an Excel summary of balances.', result: '200+ statements go out automatically each cycle.', tools: 'Zoho Books, Deluge, Excel' },
  { group: 'client', who: 'GSIS International School', color: 'soft', title: 'Fee management system', problem: 'Parents called the school office to ask about fees and balances.', did: 'Built fee and payment tracking, plus a parent portal where parents see their own statements.', result: 'About 40% fewer enquiry calls, for 500+ students.', tools: 'Zoho Creator, Deluge, AngularJS' },
  { group: 'client', who: 'Best Access Doors', color: 'soft', title: 'Quote management system', problem: 'Quotes were approved by email and sales orders were created by hand.', did: 'Built online quote approval linked to CRM, with sales orders created automatically after payment, plus four dashboards.', result: 'Faster approvals and no re-typing of orders.', tools: 'Zoho Creator, CRM, Analytics, Deluge' },
]

export const challenges = [
  { title: 'Combo products had no batch records', why: "Zoho doesn't record batches when a combo pack is sold.", fix: 'I built a step that uses the oldest stock first and gives each pack its own batch and expiry date, so products stay traceable.' },
  { title: 'Too much data to move at once', why: 'The software only gives stock batch details one item at a time.', fix: 'I built a sync that works through every item and saves the records in groups of 200, without hitting system limits.' },
  { title: "Customers didn't know their tracking ID", why: "Customers only have their order number, not the courier's ID.", fix: 'The chat bot looks up the order first, then asks the courier, so the order number is all a customer needs.' },
  { title: 'Deliveries showed no tracking', why: "One courier's parcels showed no updates even after delivery.", fix: "I found the courier names didn't match between two systems and fixed the matching, so updates came through." },
  { title: 'Dashboards broke on platform limits', why: 'Some reports failed because of limits in the software.', fix: 'I changed how the dashboards fetch and filter data so they load reliably.' },
]

export const skills = [
  { title: 'Development', color: 'blue', line: 'Building custom features and logic.', items: ['Deluge scripting', 'Custom functions', 'Workflows', 'Scheduled jobs', 'Custom buttons', 'Approvals', 'CRM widgets'] },
  { title: 'Integration', color: 'amber', line: 'Making different systems talk to each other.', items: ['REST APIs', 'OAuth', 'JSON', 'Webhooks', 'COQL', 'Shopify', 'Shipway', 'Google Sheets'] },
  { title: 'AI & automation', color: 'green', line: 'AI assistants and tools that run routine work automatically.', items: ['Zia AI Studio', 'Zoho MCP', 'Claude AI', 'n8n', 'Zoho Flow', 'Google Apps Script'] },
  { title: 'Web development', color: 'ink', line: 'Building web pages and portals.', items: ['HTML', 'CSS', 'JavaScript', 'AngularJS'] },
  { title: 'Reports & tools', color: 'soft', line: 'Reporting and day-to-day developer tools.', items: ['Zoho Analytics', 'Excel', 'Git', 'GitHub', 'Vercel'] },
]

// Metro map: stations sit on a grid (x and y from 0 to 1); lines list the stations they pass through.
export const stations = {
  forms: ['Zoho Forms', 'Forms', 0, 0], crm: ['Zoho CRM', 'CRM', 1, 0], desk: ['Zoho Desk', 'Desk', 2, 0], claude: ['Claude AI', 'Claude AI', 3, 0],
  books: ['Zoho Books', 'Books', 0, 1], inv: ['Inventory', 'Inventory', 1, 1], creator: ['Creator', 'Creator', 2, 1], mcp: ['Zoho MCP', 'MCP', 3, 1],
  shopify: ['Shopify', 'Shopify', 0, 2], shipway: ['Shipway', 'Shipway', 1, 2], salesiq: ['SalesIQ', 'SalesIQ', 2, 2], n8n: ['n8n', 'n8n', 3, 2],
}

export const lines = [
  { id: 'red', name: 'Production & accounts', desc: 'Stock, batches and invoices kept in step', paths: [['books', 'inv', 'creator']] },
  { id: 'blue', name: 'Sales & support', desc: 'Enquiries, sales targets and complaints', paths: [['forms', 'crm', 'desk', 'creator']] },
  { id: 'amber', name: 'Shipping & online shop', desc: 'Orders, parcels and delivery updates', paths: [['shopify', 'shipway', 'inv'], ['shipway', 'salesiq', 'n8n']] },
  { id: 'green', name: 'AI assistant (Zoho MCP)', desc: 'Ask business questions in plain words', paths: [['claude', 'mcp', 'inv', 'books']], offset: 10 },
]
