# Support Compass – project notes

## What the app is for
A Tier 3 support team at an enterprise content management vendor uses it during an incident. An engineer types one word (for example a product name) and sees the customers and escalation tickets that match, in one list, each row labelled "Customer" or "Ticket".

## Main screens
- **Search** (`#/`): a search box and one result list. Customers and tickets appear together, each with a label.
- **Customer** (`#/customer/:id`): the customer's details.
- **Ticket** (`#/ticket/:id`): the ticket's details (status, priority, customer name, escalated to, summary).

## API endpoints (backend)
- `GET /api/search?q=` – one query over customers (name) and tickets (title). Returns up to 50 hits: `kind`, `id`, `title`, `subtitle`, `matchField` ("Name" or "Title").
- `GET /api/support/customers/{id}` – one customer.
- `GET /api/support/tickets/{id}` – one ticket.

## Database
- Tables: `public.support_customers`, `public.support_tickets`. Created and filled with sample rows the first time a request needs them.
- A database over its monthly limit answers 503 `database_resting`; the app shows "This app is resting and will be back soon."

## Decisions so far
- First version built from the agreed design (name, users, the two main screens).
- Search runs when the user presses Search (no search on every keystroke).
- Sample content is display data only.

## Skill path progress
- Step 1 (one query, two tables, one result list): first version built. Open question for the user: should the search also look at account notes and ticket descriptions, or only names and titles (current).

## Not built yet (planned skill steps)
- Step 2: following links between a customer and its tickets.
- Step 3: ordering the mixed list.
