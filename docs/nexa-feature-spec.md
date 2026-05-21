# Nexa Feature Specification (Bangla Requirements to Implementable Backlog)

This document converts the provided 49 product directives into an implementation-ready backlog for the current codebase.

## Phase 1 — Core UX and Feed

- Name-based search and profile discovery.
- Top-right notification + search placement after login.
- Navigation: Hub, Profile, floating Post, Chat, More.
- Category filter row under search/notification.
- Infinite scroll on Home feed.
- Idea card metadata: profile name + upload time.
- Like/comment/save counters shown under action buttons.
- Toggle-like behavior (single reaction per user; second click removes like).
- Idea details page on card click.

## Phase 2 — Auth and Profile

- Email/password sign-up.
- Google login.
- Role selection at sign-up: Entrepreneur / Investor / Idea Hunter.
- Profile editable at any time: name, bio, skills, social links.
- Investor verification option in profile.

## Phase 3 — Posting and Interaction

- Posting requires category selection.
- AI-driven template by category.
- Required fields: title, long description, investment requirement.
- Card actions: Like, Comment, Join as Co-Founder, Invest.
- Comment long-press to edit.
- Threaded replies in comments.
- Show share time / upload time in feed and details.

## Phase 4 — Rating and Ranking

- 5-star rating UI (no raw numeric selector).
- Half-star support (1.5, 2.5, etc.).
- Real-time update: average rating + total raters.
- Ranking model:
  - Organic rank = average star score.
  - Promoted rank = featured placement via fee.

## Phase 5 — Chat and Orders/Invest Flow

- One-click chat from profile/idea (Messenger-like dynamic chat).
- Invest button sends chat request to post owner.
- Chat starts after owner accepts.
- Chat history persisted in dashboard.
- Ordering/invest initiator profile/name shown at top.

## Phase 6 — More Menu and Static Pages

More menu items:
- Support / Help Center
- Privacy Policy
- About Us
- Subscription
- Connect Us (contact email form)
- Log Out (always at the bottom)

## Phase 7 — Admin and Business Intelligence

- No visible Admin Panel entry for general users (secret URL only).
- Real-time admin dashboard (total users, active users, new posts, etc.).
- Income tracking (Ads + Subscription).
- Auto email on signup from admin-defined template.
- One-click PDF report with:
  - Ad Revenue
  - Traffic
  - User Growth
  - Subscription Status
  - Engagement
  - Retention Rate
  - Trending Ideas
  - Conversion Rate

## Phase 8 — Subscription Rules

- First 100 registered users: 15-day premium trial.
- User #101 onward: no free trial.
- Auto-expire at day 15 unless upgraded.
- Active subscribers must not see paid ads.
- Payment gateway/package pricing reserved for future integration.

## Explicit removals/constraints

- Remove/omit “Template Troms” option.
- Keep logout inside More menu bottom slot.

## Proposed Data Model (high-level)

- users
- profiles
- ideas
- idea_ratings
- idea_likes
- comments
- comment_replies
- saves
- chats
- chat_requests
- subscriptions
- promoted_ideas
- admin_email_templates
- analytics_daily_snapshots

## Delivery recommendation

Implement in 6 milestones:
1. Auth + Roles + Basic Profile
2. Feed + Cards + Infinite Scroll + Search
3. Post/Create + Category templates
4. Rating/Ranking + Actions + Detail page
5. Chat + Invest request workflow
6. Admin + BI + Subscription logic
