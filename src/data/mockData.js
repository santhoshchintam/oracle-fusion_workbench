// Mock Data & Knowledge Base for Oracle Fusion Cloud Practice Workbench

export const INITIAL_INVOICES = [
  {
    invoiceId: 'INV-1001',
    invoiceNum: 'ACME-2026-0801',
    supplierName: 'Acme Global Supplies LLC',
    supplierSite: 'SEATTLE_HQ',
    invoiceAmount: 14500.00,
    currency: 'USD',
    invoiceDate: '2026-08-10',
    businessUnit: 'US1 Business Unit',
    poNumber: 'PO-884920',
    status: 'Validated',
    approvalStatus: 'Approved',
    accountingStatus: 'Accounted',
    paymentStatus: 'Unpaid',
    lines: [
      { lineNum: 1, type: 'Item', amount: 12000.00, distributionCombo: '01-110-5100-000-0000', description: 'Dell Precision Workstations' },
      { lineNum: 2, type: 'Freight', amount: 2500.00, distributionCombo: '01-110-5320-000-0000', description: 'Expedited Freight Delivery' }
    ]
  },
  {
    invoiceId: 'INV-1002',
    invoiceNum: 'TECH-55912',
    supplierName: 'TechSolutions Cloud Corp',
    supplierSite: 'NEWYORK_SITE',
    invoiceAmount: 32000.50,
    currency: 'USD',
    invoiceDate: '2026-08-14',
    businessUnit: 'US1 Business Unit',
    poNumber: 'PO-884935',
    status: 'Needs Re-validation',
    approvalStatus: 'Pending Approval',
    accountingStatus: 'Unaccounted',
    paymentStatus: 'Unpaid',
    lines: [
      { lineNum: 1, type: 'Item', amount: 32000.50, distributionCombo: '01-220-7210-000-0000', description: 'Cloud Infrastructure Annual Subscription' }
    ]
  },
  {
    invoiceId: 'INV-1003',
    invoiceNum: 'ORCL-SVR-9004',
    supplierName: 'Oracle Consulting Services',
    supplierSite: 'REDWOOD_HQ',
    invoiceAmount: 85000.00,
    currency: 'USD',
    invoiceDate: '2026-08-15',
    businessUnit: 'US1 Business Unit',
    poNumber: 'PO-885001',
    status: 'Unvalidated',
    approvalStatus: 'Not Submitted',
    accountingStatus: 'Unaccounted',
    paymentStatus: 'Unpaid',
    lines: [
      { lineNum: 1, type: 'Item', amount: 85000.00, distributionCombo: '01-300-6110-000-0000', description: 'Oracle Fusion OIC Integration Consultancy' }
    ]
  }
];

export const INITIAL_WORKERS = [
  {
    personId: '10001092',
    personNumber: 'EMP-9081',
    firstName: 'Alex',
    lastName: 'Morgan',
    email: 'alex.morgan@fusionenterprise.com',
    jobTitle: 'Senior Oracle ERP Functional Consultant',
    department: 'Enterprise Applications',
    businessUnit: 'US1 Business Unit',
    managerName: 'Sarah Jenkins',
    hireDate: '2022-03-15',
    assignmentStatus: 'ACTIVE_PROCESS',
    salary: 135000,
    location: 'Redwood Shores, CA'
  },
  {
    personId: '10001093',
    personNumber: 'EMP-9082',
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya.sharma@fusionenterprise.com',
    jobTitle: 'Oracle Integration Cloud (OIC) Specialist',
    department: 'Cloud Integrations',
    businessUnit: 'US1 Business Unit',
    managerName: 'Sarah Jenkins',
    hireDate: '2023-01-10',
    assignmentStatus: 'ACTIVE_PROCESS',
    salary: 128000,
    location: 'Austin, TX'
  },
  {
    personId: '10001094',
    personNumber: 'EMP-9083',
    firstName: 'Marcus',
    lastName: 'Vance',
    email: 'marcus.vance@fusionenterprise.com',
    jobTitle: 'Global Payroll Specialist',
    department: 'Human Resources',
    businessUnit: 'US1 Business Unit',
    managerName: 'Michael Chang',
    hireDate: '2021-08-01',
    assignmentStatus: 'ACTIVE_PROCESS',
    salary: 110000,
    location: 'Chicago, IL'
  }
];

export const INITIAL_PURCHASE_ORDERS = [
  {
    poHeaderId: 'PO-884920',
    supplier: 'Acme Global Supplies LLC',
    buyer: 'David Miller',
    creationDate: '2026-08-01',
    status: 'OPEN',
    totalAmount: 14500.00,
    currency: 'USD',
    businessUnit: 'US1 Business Unit',
    lines: [
      { lineNum: 1, itemDescription: 'Dell Precision Workstations', quantity: 5, unitPrice: 2400.00, lineAmount: 12000.00 },
      { lineNum: 2, itemDescription: 'Freight & Packaging', quantity: 1, unitPrice: 2500.00, lineAmount: 2500.00 }
    ]
  },
  {
    poHeaderId: 'PO-884935',
    supplier: 'TechSolutions Cloud Corp',
    buyer: 'David Miller',
    creationDate: '2026-08-05',
    status: 'CLOSED FOR INVOICING',
    totalAmount: 32000.50,
    currency: 'USD',
    businessUnit: 'US1 Business Unit',
    lines: [
      { lineNum: 1, itemDescription: 'Cloud Infrastructure Annual Subscription', quantity: 1, unitPrice: 32000.50, lineAmount: 32000.50 }
    ]
  }
];

export const BIP_PRESET_QUERIES = [
  {
    id: 'ap_invoices_query',
    name: 'AP Invoices & Payment Schedules (Payables)',
    module: 'Financials',
    sql: `SELECT 
  aia.invoice_id,
  aia.invoice_num,
  aia.invoice_amount,
  aia.invoice_date,
  aia.invoice_currency_code,
  pv.vendor_name AS supplier_name,
  pvs.vendor_site_code AS supplier_site,
  aia.approval_status_lookup_code AS approval_status,
  aps.payment_status_flag
FROM ap_invoices_all aia
JOIN pox_vendors_v pv ON aia.vendor_id = pv.vendor_id
JOIN ap_supplier_sites_all pvs ON aia.vendor_site_id = pvs.vendor_site_id
LEFT JOIN ap_payment_schedules_all aps ON aia.invoice_id = aps.invoice_id
WHERE aia.org_id = :p_org_id
  AND aia.invoice_date >= NVL(:p_from_date, aia.invoice_date)
ORDER BY aia.invoice_date DESC`,
    parameters: [
      { name: ':p_org_id', defaultValue: '204', label: 'Business Unit Org ID' },
      { name: ':p_from_date', defaultValue: '2026-01-01', label: 'From Invoice Date' }
    ]
  },
  {
    id: 'gl_journals_query',
    name: 'GL Header & Journal Lines (General Ledger)',
    module: 'Financials',
    sql: `SELECT 
  gjh.je_batch_id,
  gjh.je_header_id,
  gjh.period_name,
  gjh.name AS journal_name,
  gjh.je_source,
  gjh.je_category,
  gjl.je_line_num,
  gcc.segment1 || '-' || gcc.segment2 || '-' || gcc.segment3 AS chart_of_accounts,
  gjl.accounted_dr AS debit_amount,
  gjl.accounted_cr AS credit_amount
FROM gl_je_headers gjh
JOIN gl_je_lines gjl ON gjh.je_header_id = gjl.je_header_id
JOIN gl_code_combinations gcc ON gjl.code_combination_id = gcc.code_combination_id
WHERE gjh.period_name = :p_period_name
  AND gjh.status = 'P' -- Posted Status
ORDER BY gjh.je_header_id, gjl.je_line_num`,
    parameters: [
      { name: ':p_period_name', defaultValue: 'AUG-26', label: 'GL Period Name' }
    ]
  },
  {
    id: 'hcm_worker_assignment',
    name: 'HCM Worker & Assignment Details (Global HR)',
    module: 'HCM',
    sql: `SELECT 
  papf.person_id,
  papf.person_number,
  ppnf.first_name,
  ppnf.last_name,
  paam.assignment_number,
  paam.assignment_status_type,
  pj.name AS job_name,
  haou.name AS department_name
FROM per_all_people_f papf
JOIN per_person_names_f ppnf ON papf.person_id = ppnf.person_id AND ppnf.name_type = 'GLOBAL'
JOIN per_all_assignments_m paam ON papf.person_id = paam.person_id AND paam.primary_flag = 'Y'
LEFT JOIN per_jobs_f pj ON paam.job_id = pj.job_id
LEFT JOIN hr_all_organization_units haou ON paam.organization_id = haou.organization_id
WHERE SYSDATE BETWEEN papf.effective_start_date AND papf.effective_end_date
  AND papf.person_number = NVL(:p_person_num, papf.person_number)`,
    parameters: [
      { name: ':p_person_num', defaultValue: 'EMP-9081', label: 'Person Number' }
    ]
  }
];

export const REST_PRESET_ENDPOINTS = [
  {
    id: 'create_ap_invoice',
    name: 'Create AP Invoice',
    method: 'POST',
    path: '/fscmRestApi/resources/11.13.18.05/invoices',
    headers: {
      'Content-Type': 'application/vnd.oracle.adf.resourceitem+json',
      'Authorization': 'Basic RklOX0NPTlNVTFRBTlQ6T3JhY2xlMTIzIQ=='
    },
    body: {
      InvoiceNumber: "REST-INV-2026-909",
      InvoiceCurrency: "USD",
      InvoiceAmount: 4500.00,
      InvoiceDate: "2026-08-16",
      BusinessUnit: "US1 Business Unit",
      Supplier: "Acme Global Supplies LLC",
      SupplierSite: "SEATTLE_HQ",
      invoiceLines: [
        {
          LineNumber: 1,
          LineAmount: 4500.00,
          DistributionCombination: "01-110-5100-000-0000",
          LineType: "Item"
        }
      ]
    }
  },
  {
    id: 'get_ap_invoices',
    name: 'Get Invoices List',
    method: 'GET',
    path: '/fscmRestApi/resources/11.13.18.05/invoices?finder=InvoiceFinder;InvoiceNumber=ACME-2026-0801',
    headers: {
      'Accept': 'application/json',
      'Authorization': 'Basic RklOX0NPTlNVTFRBTlQ6T3JhY2xlMTIzIQ=='
    },
    body: null
  },
  {
    id: 'create_employee',
    name: 'Hire New Employee (HCM)',
    method: 'POST',
    path: '/hcmRestApi/resources/11.13.18.05/emps',
    headers: {
      'Content-Type': 'application/vnd.oracle.adf.resourceitem+json',
      'Authorization': 'Basic SENNX1NQRUNJQUxJU1Q6T3JhY2xlMTIzIQ=='
    },
    body: {
      FirstName: "Daniel",
      LastName: "Rios",
      EmailAddress: "daniel.rios@fusionenterprise.com",
      HireDate: "2026-09-01",
      LegalEmployerName: "US1 Legal Entity",
      BusinessUnitName: "US1 Business Unit",
      DepartmentName: "Enterprise Applications",
      JobName: "Oracle Fusion ERP Developer"
    }
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Which Oracle Fusion tool is specifically used for high-volume batch data loading via CSV zip archives?",
    options: [
      "Oracle BI Publisher (BIP)",
      "File-Based Data Import (FBDI)",
      "Oracle Transactional Business Intelligence (OTBI)",
      "Visual Builder Cloud Service (VBCS)"
    ],
    correctAnswer: 1,
    explanation: "FBDI (File-Based Data Import) is Oracle Fusion's official interface mechanism to load bulk financial, HCM, and supply chain data into interface tables using macro-enabled Excel spreadsheets and CSV control files."
  },
  {
    id: 2,
    question: "What is the role of Subledger Accounting (SLA) in Oracle Fusion Financials?",
    options: [
      "SLA imports bank statements directly into Cash Management.",
      "SLA acts as a rule-based accounting engine that translates subledger transactions (AP, AR, Assets) into General Ledger (GL) journal entries.",
      "SLA creates PDF purchase orders for suppliers.",
      "SLA generates worker assignment numbers in HCM."
    ],
    correctAnswer: 1,
    explanation: "Subledger Accounting (SLA) sits between subledger applications (AP, AR, Procurement) and the General Ledger (GL). It evaluates accounting rules to generate balanced journal entries."
  },
  {
    id: 3,
    question: "In Oracle Fusion Security Architecture, which type of role determines WHAT operations (privileges/tasks) a user can perform?",
    options: [
      "Data Role",
      "Duty Role",
      "Job Role",
      "Abstract Role"
    ],
    correctAnswer: 1,
    explanation: "Duty Roles define a logical group of tasks and privileges required to fulfill a specific job responsibility (e.g., Payables Invoice Creation Duty)."
  },
  {
    id: 4,
    question: "Which ESS job is executed to transfer CSV data from UCM (Universal Content Management) staging into Fusion interface tables during FBDI?",
    options: [
      "Import Payables Invoices",
      "Load Interface File for Import",
      "Create Accounting",
      "Validate Invoices"
    ],
    correctAnswer: 1,
    explanation: "The 'Load Interface File for Import' job parses the uploaded zip archive and executes SQLLdr scripts to populate interface tables (e.g. AP_INVOICES_INTERFACE)."
  },
  {
    id: 5,
    question: "What primary technology powers real-time drag-and-drop analytics directly against OTBI subject areas?",
    options: [
      "Oracle Analytics Server / BI Server (Logical SQL against transactional views)",
      "Apache Hadoop",
      "Oracle Data Integrator (ODI) batch ETL",
      "PL/SQL Web Toolkit"
    ],
    correctAnswer: 0,
    explanation: "OTBI evaluates Logical SQL against real-time Oracle Fusion database View Objects (VOs), allowing real-time reporting without ETL delays."
  }
];

export const FUSION_KNOWLEDGE_BASE = [
  {
    title: "Chart of Accounts (COA) Structure",
    category: "Financials Architecture",
    description: "Oracle Fusion COA defines your accounting structure using segments (e.g., Company - Department - Account - Sub-Account - Intercompany). Segment combinations form the GL Code Combination ID (CCID)."
  },
  {
    title: "Enterprise Structure Hierarchy",
    category: "Core Setup",
    description: "Location hierarchy: Enterprise -> Legal Entities -> Primary Ledgers -> Business Units (BU) -> Inventory Organizations."
  },
  {
    title: "BIP Data Model vs OTBI Analysis",
    category: "Reporting & Analytics",
    description: "BIP uses custom SQL queries against physical database tables for pixel-perfect PDF/Excel outputs. OTBI uses subject areas and Logical SQL for ad-hoc business user dashboards."
  },
  {
    title: "Role-Based Access Control (RBAC)",
    category: "Security & Administration",
    description: "Fusion security consists of Job Roles (assigned to users), Duty Roles (assigned to job roles), Privileges (granular permissions), and Data Security Policies (restricting access by BU or Ledger)."
  }
];
