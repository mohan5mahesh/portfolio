// The Zoho apps shown with icons on the site.
// The icons are original drawings that show what each app does; they are not Zoho's logos.
// To use official logos instead: put the image files in public/logos/ and set `logo` below,
// e.g. logo: 'logos/zoho-crm.svg'. Check Zoho's brand guidelines before using their logos.

export const apps = {
  creator:   { name: 'Zoho Creator',   short: 'Creator',   color: 'red',   logo: '', about: 'Build custom business apps',
               icon: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><path d="M17.25 13.5v7.5M13.5 17.25H21"/>' },
  crm:       { name: 'Zoho CRM',       short: 'CRM',       color: 'blue',  logo: '', about: 'Track customers, leads and sales',
               icon: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5.4 6-5.4s5.4 2 6 5.4"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14.2c2.4.2 4 1.8 4.5 4.6"/>' },
  books:     { name: 'Zoho Books',     short: 'Books',     color: 'green', logo: '', about: 'Invoices, payments and accounts',
               icon: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>' },
  inventory: { name: 'Zoho Inventory', short: 'Inventory', color: 'amber', logo: '', about: 'Stock, batches and shipments',
               icon: '<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/>' },
  analytics: { name: 'Zoho Analytics', short: 'Analytics', color: 'blue',  logo: '', about: 'Reports and dashboards',
               icon: '<path d="M3.5 20.5h17"/><path d="M5 16l4.5-5 3.5 3 6-7"/><circle cx="19" cy="7" r="1.4"/>' },
  desk:      { name: 'Zoho Desk',      short: 'Desk',      color: 'red',   logo: '', about: 'Customer support tickets',
               icon: '<path d="M4.5 13.5v-1.5a7.5 7.5 0 0 1 15 0v1.5"/><rect x="3" y="13" width="4" height="6" rx="1.6"/><rect x="17" y="13" width="4" height="6" rx="1.6"/><path d="M19 19c0 1.2-1.5 2-4 2h-2"/>' },
  forms:     { name: 'Zoho Forms',     short: 'Forms',     color: 'green', logo: '', about: 'Online forms and enquiries',
               icon: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5"/><path d="M8.5 10l1.5 1.5L12.5 9M8.5 15.5l1.5 1.5 2.5-2.5M14.5 10.5H16M14.5 16H16"/>' },
  salesiq:   { name: 'Zoho SalesIQ',   short: 'SalesIQ',   color: 'amber', logo: '', about: 'Website chat and chat bots',
               icon: '<path d="M4 5.5h16v10H10l-4.5 4v-4H4z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/>' },
  flow:      { name: 'Zoho Flow',      short: 'Flow',      color: 'blue',  logo: '', about: 'Connect apps without code',
               icon: '<circle cx="5.5" cy="12" r="2.3"/><circle cx="18.5" cy="5.5" r="2.3"/><circle cx="18.5" cy="18.5" r="2.3"/><path d="M7.8 12h3.2c2 0 2.5-6.5 5.2-6.5M11 12c2 0 2.5 6.5 5.2 6.5"/>' },
  zia:       { name: 'Zia AI Studio',  short: 'Zia AI',    color: 'green', logo: '', about: 'AI features inside Zoho',
               icon: '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>' },
  mcp:       { name: 'Zoho MCP',       short: 'Zoho MCP',  color: 'red',   logo: '', about: 'Connect AI assistants to Zoho data',
               icon: '<path d="M9 3.5v4M15 3.5v4"/><path d="M6.5 7.5h11v3.5a5.5 5.5 0 0 1-11 0z"/><path d="M12 16.5v4"/>' },
}

// Order shown in the "Zoho apps I work with" grid
export const appOrder = ['creator', 'crm', 'books', 'inventory', 'analytics', 'desk', 'forms', 'salesiq', 'flow', 'zia', 'mcp']
