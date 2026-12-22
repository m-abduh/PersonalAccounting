# Product Requirements Document (PRD)
# Personal Accounting SaaS

**Product Type:** Multi-User SaaS Web Application  
**Version:** 1.0  
**Status:** Development Specification  
**Language:** English (technical specification)  
**Target:** Individual users and personal financial management

---

# 1. Product Overview

## 1.1 Product Description

Personal Accounting is a web-based SaaS application that enables individuals to manage their personal finances using structured accounting principles.

The application provides financial transaction recording, account management, budgeting, accounting journals, financial statements, and financial analysis within a single platform.

Each registered user receives a private workspace. Users can manage their financial records independently, with the possibility of supporting shared workspaces in future versions.

## 1.2 Product Objectives

1. Provide structured personal financial management.
2. Implement proper double-entry accounting.
3. Provide accurate and consistent financial reports.
4. Track personal assets, liabilities, and net worth.
5. Support multiple users with isolated financial data.
6. Provide a simple interface without sacrificing accounting functionality.

## 1.3 Target Users

- Individuals managing personal finances.
- Freelancers and independent professionals.
- Individuals managing multiple bank accounts.
- Individuals tracking personal assets and investments.
- Families managing shared financial records (future development).

---

# 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js |
| UI | React |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Backend | NestJS |
| HTTP Platform | Express |
| Language | TypeScript |
| ORM | Prisma |
| Database | PostgreSQL |
| Validation | Zod |
| API Documentation | Swagger / OpenAPI |
| Authentication | Secure session / HTTP-only cookies |
| Deployment | Vercel + VPS |

## 2.1 Architecture

The application uses a modular monolith architecture.

Frontend and backend are separate applications within one repository.

```text
personal-accounting/
│
├── apps/
│   ├── web/
│   │   ├── app/
│   │   │   ├── (marketing)/
│   │   │   ├── (auth)/
│   │   │   └── (dashboard)/
│   │   ├── components/
│   │   └── lib/
│   │
│   └── api/
│       └── src/
│           ├── auth/
│           ├── users/
│           ├── workspaces/
│           ├── accounts/
│           ├── categories/
│           ├── transactions/
│           ├── budgets/
│           ├── accounting/
│           ├── assets/
│           ├── liabilities/
│           ├── reports/
│           └── subscriptions/
│
├── prisma/
│   └── schema.prisma
│
├── packages/
│   └── shared/
│
└── package.json
```

---

# 3. Product Structure

The application consists of three main areas.

## 3.1 Public Website

Accessible without authentication.

Features:
- Landing Page
- Product Features
- Pricing
- About
- FAQ
- Contact
- Login
- Registration

## 3.2 Authentication

Features:
- User Registration
- Login
- Logout
- Email Verification
- Forgot Password
- Password Reset
- Session Management
- Optional Google Authentication
- Account Security

## 3.3 Internal Application

The authenticated application contains the following navigation:

1. Dashboard
2. Accounts
3. Transactions
4. Budgets
5. Assets & Liabilities
6. Accounting
7. Reports
8. Settings

Investments and recurring transactions can initially be included as capabilities within existing modules rather than separate navigation items.

---

# 4. Functional Requirements

## 4.1 Dashboard

Provides an overview of the user's financial condition.

Features:
- Total Net Worth
- Total Assets
- Total Liabilities
- Total Income
- Total Expenses
- Available Cash Balance
- Monthly Cash Flow
- Income vs Expense Chart
- Expense Breakdown
- Budget Progress
- Recent Transactions
- Upcoming Payments

Filters:
- Current Month
- Previous Month
- Current Year
- Custom Date Range

## 4.2 Accounts Management

Manages financial accounts owned by the user.

Supported account types:
- Cash
- Bank Account
- E-Wallet
- Savings Account
- Investment Cash Account

Features:
- Create Account
- Edit Account
- Archive Account
- Opening Balance
- Current Balance
- Account Details
- Account Statement
- Account Transfers
- Account Reconciliation
- Transaction History

Rules:
- Every financial account must be linked to a corresponding Chart of Accounts entry.
- Account balances must be derived from posted accounting entries.
- Archived accounts retain historical transactions.
- Account transfers must not affect income or expenses.

## 4.3 Transactions Management

Handles all financial activities.

Transaction types:
- Income
- Expense
- Transfer
- Adjustment
- Refund

Transaction fields:
- Transaction Number
- Transaction Date
- Transaction Type
- Account
- Category
- Amount
- Description
- Payee / Payer
- Attachment
- Status

Features:
- Create Transaction
- Edit Draft Transaction
- Post Transaction
- Reverse Transaction
- Search Transactions
- Filter Transactions
- Transaction Details
- Transaction Attachments
- Transaction History

Rules:
- Posted transactions generate corresponding accounting journal entries.
- Debit and credit must always balance.
- Posted transactions cannot be silently deleted or modified.
- Corrections must be recorded through reversal and replacement entries.
- Monetary calculations must use decimal precision.

## 4.4 Budget Management

Provides control over planned expenses.

Features:
- Create Budget
- Monthly Budget
- Annual Budget
- Category Budget
- Budget Allocation
- Actual Spending
- Remaining Budget
- Budget vs Actual
- Overspending Indicators
- Budget History

Rules:
- Budget calculations use posted expense transactions.
- Transfers are excluded from expense calculations.
- Budgets do not directly generate accounting journal entries.

## 4.5 Assets & Liabilities

Manages personal wealth and financial obligations.

### Assets

Supported assets:
- Cash
- Property
- Vehicles
- Equipment
- Furniture
- Other Personal Assets

Features:
- Asset Registration
- Purchase Value
- Acquisition Date
- Current Valuation
- Useful Life
- Depreciation
- Disposal
- Asset History

### Liabilities

Supported liabilities:
- Personal Loans
- Credit Card Debt
- Installment Debt
- Mortgage
- Other Liabilities

Features:
- Liability Registration
- Original Principal
- Interest Rate
- Installment Schedule
- Payment History
- Outstanding Balance
- Due Date

### Receivables

Features:
- Record Money Lent
- Borrower Information
- Original Amount
- Repayment Tracking
- Outstanding Receivables

Rules:
- Assets and liabilities must be reflected in the accounting records.
- Asset valuation changes must be traceable.
- Debt repayments must distinguish principal and interest.

## 4.6 Accounting Management

The accounting engine is the financial source of truth.

### Chart of Accounts

Account classifications:

| Account Type | Examples |
|---|---|
| Assets | Cash, Bank, Property |
| Liabilities | Loans, Credit Card Debt |
| Equity | Opening Equity, Retained Net Worth |
| Income | Salary, Business Income |
| Expenses | Food, Transportation, Utilities |

Features:
- Create Account
- Edit Account
- Account Hierarchy
- Account Number
- Account Classification
- Normal Balance
- Active / Inactive Status

### Journal Entries

Features:
- Automatic Journal Generation
- Manual Journal Entries
- Journal Posting
- Journal Reversal
- Adjusting Entries
- Opening Entries
- Journal History

Rules:
- Every journal must have at least two journal lines.
- Total debit must equal total credit.
- Posted journals are immutable.
- Draft journals can be edited.
- Every journal must belong to an accounting period.

### General Ledger

Features:
- Account Ledger
- Debit and Credit Movements
- Opening Balance
- Closing Balance
- Date Filtering
- Journal References

### Trial Balance

Features:
- Account Listing
- Debit Totals
- Credit Totals
- Balance Validation
- Period Filtering

### Accounting Period

Features:
- Monthly Periods
- Period Closing
- Period Locking
- Reopening by Authorized Action
- Closing History

## 4.7 Financial Reports

Reports must be generated from accounting records.

Required reports:

| Report | Description |
|---|---|
| Balance Sheet | Assets, liabilities, equity |
| Income Statement | Income and expenses |
| Cash Flow Statement | Cash inflows and outflows |
| Trial Balance | Debit and credit balances |
| General Ledger | Account movements |
| Journal Report | Accounting journal history |
| Account Statement | Financial account history |
| Income Report | Income analysis |
| Expense Report | Expense analysis |
| Budget Report | Budget vs actual |
| Net Worth Report | Wealth development |
| Asset Report | Asset listing and valuation |
| Liability Report | Outstanding obligations |

Export:
- PDF
- Excel
- CSV

## 4.8 Settings

Features:
- Personal Profile
- Account Security
- Password Management
- Email Preferences
- Workspace Settings
- Currency
- Date Format
- Number Format
- Financial Year
- Default Accounts
- Default Categories
- Notification Preferences
- Data Export
- Subscription Management

---

# 5. Multi-User and Workspace Architecture

## 5.1 Workspace Model

Each user receives one default personal workspace after registration.

A user may eventually belong to multiple workspaces.

Examples:
- Personal Workspace
- Family Workspace
- Shared Financial Workspace

## 5.2 Workspace Isolation

All financial records must be associated with a workspace.

Rules:
- Users can only access authorized workspaces.
- Financial data must never leak across workspaces.
- Workspace membership determines access permissions.
- All backend queries must enforce workspace authorization.
- Frontend visibility alone is not sufficient security.

## 5.3 Workspace Roles

Future shared workspace roles:

| Role | Permissions |
|---|---|
| Owner | Full workspace control |
| Admin | Manage workspace and members |
| Editor | Create and manage financial records |
| Viewer | Read-only access |

---

# 6. Database Design

The database uses PostgreSQL with Prisma ORM.

The schema is divided into six domains.

## 6.1 Identity Domain

### users

Stores registered user information.

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| name | VARCHAR | Full name |
| email | VARCHAR | Unique email |
| password_hash | VARCHAR | Hashed password |
| email_verified_at | TIMESTAMP | Verification date |
| created_at | TIMESTAMP | Creation date |
| updated_at | TIMESTAMP | Update date |

### profiles

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | FK users |
| avatar_url | TEXT | Profile image |
| phone | VARCHAR | Phone number |
| timezone | VARCHAR | User timezone |
| locale | VARCHAR | Language preference |
| created_at | TIMESTAMP | Creation date |

### sessions

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | FK users |
| token_hash | VARCHAR | Hashed session token |
| expires_at | TIMESTAMP | Expiration |
| created_at | TIMESTAMP | Creation date |

### workspaces

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| name | VARCHAR | Workspace name |
| type | ENUM | PERSONAL / SHARED |
| base_currency | VARCHAR(3) | Default currency |
| owner_id | UUID | FK users |
| created_at | TIMESTAMP | Creation date |

### workspace_members

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | FK workspaces |
| user_id | UUID | FK users |
| role | ENUM | OWNER / ADMIN / EDITOR / VIEWER |
| joined_at | TIMESTAMP | Membership date |

Constraints:
- Unique `(workspace_id, user_id)`.
- A user can belong to multiple workspaces.
- A personal workspace is created automatically upon registration.

## 6.2 Financial Domain

### accounts

Stores financial accounts visible to users.

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | FK workspaces |
| ledger_account_id | UUID | FK chart_of_accounts |
| name | VARCHAR | Account name |
| type | ENUM | CASH / BANK / EWALLET / SAVINGS / INVESTMENT |
| currency | VARCHAR(3) | Account currency |
| opening_balance | DECIMAL(20,4) | Initial balance |
| is_active | BOOLEAN | Account status |
| created_at | TIMESTAMP | Creation date |

### categories

Stores income and expense categories.

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | FK workspaces |
| name | VARCHAR | Category name |
| type | ENUM | INCOME / EXPENSE |
| ledger_account_id | UUID | FK chart_of_accounts |
| parent_id | UUID | Optional self-reference |
| is_active | BOOLEAN | Category status |

### transactions

Stores user-facing financial transactions.

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | FK workspaces |
| account_id | UUID | FK accounts |
| destination_account_id | UUID | Optional FK accounts |
| category_id | UUID | Optional FK categories |
| transaction_number | VARCHAR | Unique transaction number per workspace |
| type | ENUM | INCOME / EXPENSE / TRANSFER / ADJUSTMENT / REFUND |
| amount | DECIMAL(20,4) | Transaction amount |
| transaction_date | TIMESTAMP | Transaction date |
| description | TEXT | Description |
| status | ENUM | DRAFT / POSTED / REVERSED |
| created_by | UUID | FK users |
| created_at | TIMESTAMP | Creation date |
| updated_at | TIMESTAMP | Update date |

### transaction_attachments

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| transaction_id | UUID | FK transactions |
| file_name | VARCHAR | Original file name |
| file_url | TEXT | Storage location |
| mime_type | VARCHAR | File type |
| uploaded_at | TIMESTAMP | Upload date |

## 6.3 Accounting Domain

### chart_of_accounts

Stores the accounting account structure.

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | FK workspaces |
| code | VARCHAR | Account code |
| name | VARCHAR | Account name |
| type | ENUM | ASSET / LIABILITY / EQUITY / INCOME / EXPENSE |
| parent_id | UUID | Optional self-reference |
| normal_balance | ENUM | DEBIT / CREDIT |
| is_system | BOOLEAN | System account |
| is_active | BOOLEAN | Account status |

### accounting_periods

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | FK workspaces |
| name | VARCHAR | Period name |
| start_date | DATE | Start date |
| end_date | DATE | End date |
| status | ENUM | OPEN / CLOSED / LOCKED |
| closed_at | TIMESTAMP | Closing date |

### journal_entries

Stores accounting journal headers.

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | FK workspaces |
| accounting_period_id | UUID | FK accounting_periods |
| transaction_id | UUID | Optional FK transactions |
| journal_number | VARCHAR | Journal number |
| entry_date | TIMESTAMP | Journal date |
| description | TEXT | Journal description |
| status | ENUM | DRAFT / POSTED / REVERSED |
| reversal_of_id | UUID | Optional self-reference |
| created_by | UUID | FK users |
| posted_at | TIMESTAMP | Posting date |
| created_at | TIMESTAMP | Creation date |

### journal_lines

Stores debit and credit entries.

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| journal_entry_id | UUID | FK journal_entries |
| account_id | UUID | FK chart_of_accounts |
| description | TEXT | Line description |
| debit | DECIMAL(20,4) | Debit amount |
| credit | DECIMAL(20,4) | Credit amount |

Accounting constraints:
- Debit and credit must never both be positive on the same line.
- Journal total debit must equal journal total credit.
- Journal lines cannot be changed after posting.
- Posted journal entries cannot be physically deleted.
- Journal posting must be atomic.

### audit_logs

Stores important system activities.

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | FK workspaces |
| user_id | UUID | FK users |
| entity_type | VARCHAR | Affected entity |
| entity_id | UUID | Affected record |
| action | VARCHAR | CREATE / UPDATE / POST / REVERSE / CLOSE |
| old_values | JSONB | Previous values |
| new_values | JSONB | Updated values |
| created_at | TIMESTAMP | Activity timestamp |

## 6.4 Budget Domain

### budgets

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | FK workspaces |
| category_id | UUID | FK categories |
| name | VARCHAR | Budget name |
| amount | DECIMAL(20,4) | Planned amount |
| period_type | ENUM | MONTHLY / YEARLY / CUSTOM |
| start_date | DATE | Start date |
| end_date | DATE | End date |
| created_at | TIMESTAMP | Creation date |

## 6.5 Wealth Domain

### assets

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | FK workspaces |
| ledger_account_id | UUID | FK chart_of_accounts |
| name | VARCHAR | Asset name |
| type | VARCHAR | Asset classification |
| acquisition_date | DATE | Acquisition date |
| acquisition_cost | DECIMAL(20,4) | Purchase cost |
| useful_life_months | INTEGER | Useful life |
| residual_value | DECIMAL(20,4) | Residual value |
| created_at | TIMESTAMP | Creation date |

### asset_valuations

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| asset_id | UUID | FK assets |
| valuation_date | DATE | Valuation date |
| value | DECIMAL(20,4) | Asset value |
| method | VARCHAR | Valuation method |

### liabilities

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | FK workspaces |
| ledger_account_id | UUID | FK chart_of_accounts |
| name | VARCHAR | Liability name |
| principal_amount | DECIMAL(20,4) | Original principal |
| interest_rate | DECIMAL(10,6) | Interest rate |
| start_date | DATE | Start date |
| due_date | DATE | Final due date |
| created_at | TIMESTAMP | Creation date |

### receivables

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | FK workspaces |
| ledger_account_id | UUID | FK chart_of_accounts |
| debtor_name | VARCHAR | Debtor |
| original_amount | DECIMAL(20,4) | Original amount |
| due_date | DATE | Due date |
| status | ENUM | OPEN / PARTIAL / PAID |

## 6.6 SaaS Domain

### plans

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| name | VARCHAR | Plan name |
| price | DECIMAL(20,4) | Subscription price |
| billing_interval | ENUM | MONTHLY / YEARLY |
| limits | JSONB | Feature limitations |
| is_active | BOOLEAN | Plan status |

### subscriptions

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| workspace_id | UUID | FK workspaces |
| plan_id | UUID | FK plans |
| status | ENUM | TRIAL / ACTIVE / PAST_DUE / CANCELLED |
| started_at | TIMESTAMP | Start date |
| expires_at | TIMESTAMP | Expiration date |

### payments

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| subscription_id | UUID | FK subscriptions |
| amount | DECIMAL(20,4) | Payment amount |
| currency | VARCHAR(3) | Currency |
| provider | VARCHAR | Payment provider |
| provider_reference | VARCHAR | External reference |
| status | ENUM | PENDING / PAID / FAILED / REFUNDED |
| paid_at | TIMESTAMP | Payment date |

---

# 7. Database Relationships

## 7.1 Identity Relationships

```text
users
  │
  ├── 1:1 profiles
  │
  ├── 1:N sessions
  │
  ├── 1:N owned workspaces
  │
  └── N:M workspaces
          │
          └── workspace_members
```

## 7.2 Financial Relationships

```text
workspaces
  │
  ├── 1:N accounts
  ├── 1:N categories
  ├── 1:N transactions
  └── 1:N budgets

accounts
  │
  └── 1:1 chart_of_accounts

categories
  │
  └── N:1 chart_of_accounts

transactions
  │
  ├── N:1 accounts
  ├── N:1 categories
  ├── N:1 destination accounts
  └── 1:N transaction_attachments
```

## 7.3 Accounting Relationships

```text
workspaces
  │
  ├── 1:N chart_of_accounts
  ├── 1:N accounting_periods
  └── 1:N journal_entries

accounting_periods
  │
  └── 1:N journal_entries

transactions
  │
  └── 1:0..1 journal_entries

journal_entries
  │
  ├── 1:N journal_lines
  └── 1:0..N reversal relationships

journal_lines
  │
  └── N:1 chart_of_accounts
```

## 7.4 Wealth Relationships

```text
workspaces
  │
  ├── 1:N assets
  │      └── 1:N asset_valuations
  │
  ├── 1:N liabilities
  │
  └── 1:N receivables
```

## 7.5 SaaS Relationships

```text
plans
  │
  └── 1:N subscriptions
          │
          ├── N:1 workspaces
          └── 1:N payments
```

---

# 8. Accounting Business Rules

This section defines the fundamental accounting behavior.

## 8.1 Income Transaction

Example: Receiving salary of Rp5,000,000.

| Account | Debit | Credit |
|---|---:|---:|
| Bank Account | 5,000,000 | - |
| Salary Income | - | 5,000,000 |

## 8.2 Expense Transaction

Example: Spending Rp500,000 on groceries.

| Account | Debit | Credit |
|---|---:|---:|
| Food Expense | 500,000 | - |
| Bank Account | - | 500,000 |

## 8.3 Account Transfer

Example: Transferring Rp1,000,000 from BCA to Mandiri.

| Account | Debit | Credit |
|---|---:|---:|
| Mandiri | 1,000,000 | - |
| BCA | - | 1,000,000 |

Transfers do not generate income or expense.

## 8.4 Opening Balance

Opening balances must be recorded through opening journal entries.

Example:

| Account | Debit | Credit |
|---|---:|---:|
| Bank Account | 10,000,000 | - |
| Opening Equity | - | 10,000,000 |

## 8.5 Journal Posting

When a transaction is posted:

1. Validate transaction data.
2. Verify workspace ownership.
3. Validate account and category relationships.
4. Determine the corresponding debit and credit accounts.
5. Generate journal entries.
6. Validate debit and credit equality.
7. Verify accounting period status.
8. Commit transaction and journal atomically.
9. Record audit activity.

All operations must use PostgreSQL database transactions.

---

# 9. API Module Structure

The NestJS backend should be divided into independent modules.

| Module | Responsibility |
|---|---|
| AuthModule | Authentication and sessions |
| UsersModule | User profiles |
| WorkspacesModule | Workspace management |
| AccountsModule | Financial accounts |
| CategoriesModule | Financial categories |
| TransactionsModule | Financial transactions |
| BudgetsModule | Budget management |
| AccountingModule | Journals, COA, ledger |
| AssetsModule | Asset management |
| LiabilitiesModule | Liability management |
| ReportsModule | Financial reports |
| SubscriptionsModule | SaaS subscription |
| PaymentsModule | Payment processing |
| AuditModule | Activity tracking |

Every module should follow a consistent structure:

```text
transactions/
├── transactions.module.ts
├── transactions.controller.ts
├── transactions.service.ts
├── transactions.repository.ts
├── dto/
├── entities/
└── transactions.spec.ts
```

---

# 10. Security Requirements

Security is essential because the application stores sensitive financial information.

Requirements:

1. Passwords must be hashed using a secure password hashing algorithm.
2. Authentication must use secure HTTP-only cookies or equivalent secure sessions.
3. Workspace authorization must be enforced server-side.
4. Every financial query must be scoped to the authorized workspace.
5. Sensitive actions must be recorded in audit logs.
6. API endpoints must have rate limiting.
7. Use HTTPS.
8. Validate all incoming requests.
9. Protect against CSRF where applicable.
10. Prevent unauthorized access to attachments.
11. Implement database backups.
12. Never expose sensitive account information in logs.
13. Protect payment webhooks with signature verification.
14. Use idempotency for payment and financial posting operations.

---

# 11. Non-Functional Requirements

| Requirement | Specification |
|---|---|
| Scalability | Multi-user SaaS |
| Architecture | Modular Monolith |
| Data Integrity | Double-entry accounting |
| Database | PostgreSQL |
| Precision | Decimal financial values |
| Availability | Production-ready deployment |
| Security | Workspace isolation |
| Maintainability | Modular backend |
| Performance | Pagination and database indexing |
| Portability | PDF, CSV, Excel exports |
| Reliability | Database transactions and backups |

---

# 12. Development Roadmap

The development should be delivered incrementally.

## Phase 1 — Foundation

- Project initialization
- Next.js setup
- NestJS setup
- Express adapter
- PostgreSQL setup
- Prisma setup
- Authentication
- User management
- Workspace management
- Landing page

**Deliverable:** Users can register, log in, and access their own workspace.

## Phase 2 — Financial Management

- Accounts
- Chart of Accounts
- Categories
- Opening Balances
- Income Transactions
- Expense Transactions
- Transfers
- Transaction History

**Deliverable:** Users can record and manage their financial activities.

## Phase 3 — Accounting Engine

- Journal Entries
- Journal Posting
- Journal Reversal
- General Ledger
- Trial Balance
- Accounting Periods
- Period Closing
- Audit Trail

**Deliverable:** All posted transactions generate valid accounting entries.

## Phase 4 — Financial Reports

- Balance Sheet
- Income Statement
- Cash Flow Statement
- Account Statements
- Expense Reports
- Income Reports
- Net Worth Reports
- PDF and CSV Exports

**Deliverable:** Users can generate accurate financial reports.

## Phase 5 — Financial Management

- Budgets
- Assets
- Asset Valuation
- Depreciation
- Liabilities
- Receivables
- Repayment Tracking

**Deliverable:** Users can manage their broader personal financial position.

## Phase 6 — SaaS Operations

- Subscription Plans
- Billing
- Payment Gateway
- Subscription Management
- Admin Dashboard
- Usage Limits
- Email Notifications

**Deliverable:** The application can operate as a commercial SaaS product.

---

# 13. MVP Scope

The initial public release should not include every feature in this document.

The minimum viable product consists of:

| Module | MVP |
|---|---|
| Landing Page | Yes |
| Authentication | Yes |
| Workspace | Yes |
| Dashboard | Yes |
| Accounts | Yes |
| Categories | Yes |
| Transactions | Yes |
| Chart of Accounts | Yes |
| Journal Entries | Yes |
| General Ledger | Yes |
| Trial Balance | Yes |
| Balance Sheet | Yes |
| Income Statement | Yes |
| Cash Flow | Yes |
| Budgets | Basic |
| Assets & Liabilities | Later |
| Investments | Later |
| Subscription | Later |

The first release must prioritize financial data integrity rather than the number of available features.

---

# 14. Acceptance Criteria

The product is considered ready for its initial release when:

- Users can register and authenticate.
- Every user receives a personal workspace.
- Financial records are isolated by workspace.
- Users can create and manage accounts.
- Users can record income, expenses, and transfers.
- Every posted transaction generates valid journal entries.
- All posted journals satisfy debit-credit equality.
- Users can inspect general ledger movements.
- Trial Balance is balanced.
- Financial statements reconcile with accounting records.
- Posted transactions cannot be silently deleted.
- Audit history is available for critical operations.
- Database backups and recovery procedures are tested.
- Users can export their financial records.

---

# 15. Final Product Direction

Personal Accounting should remain a focused financial management platform.

The product is not intended to become a full enterprise ERP.

Its primary responsibilities are:

1. **Financial Recording:** Record all personal financial activities.
2. **Accounting:** Maintain accurate double-entry accounting records.
3. **Financial Reporting:** Provide reliable financial statements.
4. **Financial Management:** Manage budgets, assets, liabilities, and cash flow.
5. **Wealth Tracking:** Monitor personal net worth and financial development.

**Core Product Principle:**

Keep the user interface simple while maintaining a reliable and professional accounting engine underneath.

The product should make professional accounting accessible to individuals without requiring them to understand complex accounting operations.