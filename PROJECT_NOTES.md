# Support Compass – project notes

## What the app is for
A Tier 3 support team at an enterprise content management vendor uses it during an incident. An engineer types one word (for example a product name) and sees the customers and escalation tickets that match, in one list, each row labelled "Customer" or "Ticket".

## Main screens
- **Search** (`#/`): a search box and one result list. Customers and tickets appear together, each with a label.
- **Customer** (`#/customer/:id`): the customer's details.
- **Ticket** (`#/ticket/:id`): the ticket's details (status, priority, customer name, escalated to, summary).

## API endpoints (backend)
- `GET /api/support/search?q=` – one search over customers (name, product, region) and tickets (title, product, summary). Returns up to 50 hits: `kind`, `id`, `title`, `subtitle`.
- `GET /api/support/customers/{id}` – one customer.
- `GET /api/support/tickets/{id}` – one ticket.

## Database
- Tables: `public.support_customers`, `public.support_tickets`. Created and filled with sample rows the first time a request needs them.
- A database over its monthly limit answers 503 `database_resting`; the app shows "This app is resting and will be back soon."

## Decisions so far
- First version built from the agreed design (name, users, the two main screens).
- Search runs when the user presses Search (no search on every keystroke).
- Sample content is display data only.

## Not built yet (planned skill steps)
- Step 1: one query over two tables, one result list (the search above is the first version of it).
- Step 2: following links between a customer and its tickets.
- Step 3: ordering the mixed list.
