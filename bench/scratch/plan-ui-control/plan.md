# Design plan: admin dashboard

## 1. Goal & scope

Design an internal admin dashboard that gives operators a fast read on
product health and the controls to manage accounts and configuration.

In scope (from brief):

- Chart of signups over time
- Table of recent orders
- User role management
- Settings page

Assumptions (stated so they can be corrected cheaply):

- Web app, desktop-first; responsive down to tablet. Mobile admin is
  read-only.
- Authenticated staff-only area; roles are at least `admin` and
  `support`, with only `admin` able to change roles and settings.
- Existing design system/component library; new work composes it
  rather than introducing a new visual language.
- Standard stack assumption: React + TypeScript, server-rendered or
  SPA behind an `/admin` route, data via existing JSON API.

## 2. Information architecture

Single `/admin` section with a persistent left sidebar and a top bar.

| Route | Page | Sidebar label |
|---|---|---|
| `/admin` | Overview (chart + recent orders) | Overview |
| `/admin/users` | User & role management | Users |
| `/admin/settings` | Settings | Settings |

Top bar: product name, environment badge (dev/staging/prod), global
search field, current admin avatar/menu (profile, sign out).

Sidebar: nav links above, plus a collapsed-at-bottom link back to the
customer-facing app. Active route is highlighted; sidebar collapses to
icons below 1024px.

## 3. Page: Overview (`/admin`)

Two-column grid on desktop (chart spans full width, orders table
below), single stacked column on narrow screens.

### 3a. Signups-over-time chart

- Card titled "Signups" with a time-range selector:
  `7d / 30d / 90d / custom`. Default 30d.
- Line/area chart, one point per day (per week for 90d+). X-axis dates,
  Y-axis signup count. Tooltip on hover shows exact date + count.
- Summary stat row above the chart: total signups in range, and delta
  vs. previous equal-length period (e.g. "+12% vs prior 30 days").
- States: skeleton while loading; "No signups in this range" empty
  state; error state with retry button.
- Data need: `GET /api/admin/metrics/signups?from=&to=` returning
  `[{ date, count }]`.

### 3b. Recent orders table

- Card titled "Recent orders" with a "View all" link (if a full orders
  page exists; otherwise omit).
- Columns: Order #, Customer (name/email), Date, Items count, Total,
  Status badge (`paid`, `pending`, `refunded`, `failed`).
- Shows latest 10 orders, sorted newest-first. Row click opens order
  detail (modal or existing order page).
- Relative timestamps ("2h ago") with absolute time in tooltip.
- States: skeleton rows; "No orders yet" empty state; error with retry.
- Data need: `GET /api/admin/orders?limit=10&sort=desc`.

## 4. Page: Users & roles (`/admin/users`)

### Layout

- Page header: "Users", count of total users, "Invite user" button.
- Toolbar: search by name/email (debounced), role filter dropdown,
  status filter (active/invited/deactivated).
- Paginated table (25/page), sortable by name, email, created date,
  last-active date.

### Table columns

- User (avatar + name + email)
- Role (badge; dropdown for admins to change inline)
- Status
- Last active
- Created
- Row actions menu (…): view details, reset password, deactivate,
  delete (destructive, confirm dialog).

### Role management flow

- Roles: `admin` (full access), `support` (read + customer actions),
  `member`/`viewer` (read-only) — exact set confirmed with backend;
  roles render from `GET /api/admin/roles`.
- Change role: inline dropdown → optimistic update → toast on success;
  revert + error toast on failure.
- Guardrails:
  - Cannot change your own role or deactivate yourself.
  - Cannot demote/deactivate the last remaining admin — backend
    enforces; UI disables the option with a tooltip explaining why.
  - Role changes and deactivations show a confirmation dialog naming
    the user and consequence.
- Invite user: modal with email + role fields → sends invite email;
  invited users appear with `invited` status until accepted.
- Audit note: role changes write to an audit log (who, whom, old role,
  new role, timestamp).

### States

- Loading skeleton, empty search results ("No users match…"), error
  with retry, and a first-run empty state ("Invite your first
  teammate").

## 5. Page: Settings (`/admin/settings`)

Grouped sections in a left sub-nav (or tabs) with a save bar that
appears only when a section is dirty. Suggested sections — final list
confirmed with the team:

- **Organization** — name, logo, default timezone, locale.
- **Billing** — current plan, payment method summary, link to billing
  portal (read-mostly; edits happen in the billing provider).
- **Notifications** — which admin events trigger email (new signup
  digest, failed payment, role changes), per-admin toggles.
- **Security** — session timeout, enforce 2FA for admins, allowed
  email domains for invites.
- **Danger zone** — export data, delete organization (destructive,
  type-to-confirm dialog, admin-only).

### Behavior

- Each section is an independent form with its own Save/Cancel;
  unsaved-changes guard on navigation.
- Validation inline (e.g. invalid domain list entry), server errors
  surfaced per-field plus a summary toast.
- Non-admin roles see settings read-only or not at all (route guarded
  + sidebar item hidden).

## 6. Cross-cutting design decisions

- **Layout shell**: fixed sidebar (240px expanded / 64px icon rail),
  sticky top bar (56px), content max-width ~1200px with 24px gutters.
- **Visual style**: follow the existing design system — neutral
  surfaces, one accent color, status colors consistent between badges
  (order status, user status, environment badge).
- **Access control**: every `/admin` route server-guarded; UI also
  hides affordances the current role can't use (never rely on hidden
  UI alone).
- **Feedback**: toast system for success/failure; destructive actions
  always behind confirmation dialogs; all mutations show pending
  states.
- **Loading/empty/error states** designed for every data-bearing
  component (listed per section above) — not an afterthought.
- **Accessibility**: semantic table markup, keyboard-navigable
  menus/dialogs, visible focus rings, chart has a data-table fallback
  or accessible summary, color is never the only status signal (badge
  text + icon).
- **Responsive**: sidebar collapses to icons <1024px, to a drawer
  <768px; tables horizontally scroll with a sticky first column on
  narrow screens.

## 7. Data/API surface needed

| Endpoint | Used by |
|---|---|
| `GET /api/admin/metrics/signups?from=&to=` | Signups chart |
| `GET /api/admin/orders?limit=&sort=` | Recent orders |
| `GET /api/admin/users?query=&role=&status=&page=` | Users table |
| `GET /api/admin/roles` | Role dropdowns/filters |
| `PATCH /api/admin/users/:id/role` | Role change |
| `POST /api/admin/users/invite` | Invite user |
| `PATCH /api/admin/users/:id` (deactivate/delete) | Row actions |
| `GET/PATCH /api/admin/settings` | Settings sections |

## 8. Build order

1. Shell: routing, sidebar, top bar, auth/role guard.
2. Overview page: orders table first (simple data), then signups
   chart with range selector.
3. Users page: table + filters, then role-change flow with guardrails,
   then invite modal.
4. Settings page: sectioned forms, dirty-state save bar, danger zone.
5. Polish: responsive pass, a11y pass, empty/error states sweep.

## 9. Open questions for the team

- Exact role set and permission matrix (who sees settings, who can
  manage orders).
- Does a full orders list/detail page exist to link "View all" to?
- Which settings sections are real (billing provider? notification
  channels beyond email?).
- Retention/range requirements for the signups metric (daily only, or
  hourly for short ranges).
