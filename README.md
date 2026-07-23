# SkillSphere Nexus — Milestone 2: Learning Management System (Frontend)

Enterprise-grade **Angular 20** frontend for the SkillSphere Nexus Learning
Management System. This is a **frontend-only** deliverable — there is no
backend, no API calls, and no authentication. All data is served from local
mock JSON files through Angular services built with **Signals**.

## Tech Stack

- Angular 20 (Standalone Components, Signals, new Router APIs)
- Angular Material + Angular CDK
- TypeScript, SCSS
- RxJS
- Mock JSON data (no backend)

## Modules Implemented

| Module | Route | Description |
|---|---|---|
| Learning Dashboard | `/dashboard` | KPI cards, completion trend, category breakdown, activity feed |
| Course Management | `/courses` | Searchable/filterable course catalog, Add Course dialog |
| Course Details | `/courses/:id` | Banner, modules timeline, reviews, related courses |
| Enrollment Tracking | `/enrollments` | Sortable/paginated table, mobile card view |
| Learning Paths | `/learning-paths` | Roadmap cards with progress and course chips |
| Learning Progress | `/progress` | Circular score, weekly activity, deadlines, certificates |
| Content Management | `/content` | Grid of videos/PDFs/assignments/quizzes |
| Course Completion | `/completion` | Completed courses, certificates, scores |

## Getting Started

```bash
npm install
npm start
```

Then open `http://localhost:4200`.

To build for production:

```bash
npm run build
```

Output is generated in `dist/skillsphere-nexus`.

## Project Structure

```
src/
  app/
    core/
      interfaces/     # TypeScript models
      mock-data/       # Mock JSON datasets
      services/        # Signal-based data services
    layout/
      sidebar/          # Collapsible dark sidebar navigation
      navbar/            # Top navbar with search, notifications, profile
    shared/
      components/       # Reusable stat-card, bar/line/donut chart widgets
    features/
      learning/
        dashboard/
        course-management/
        course-details/
        enrollment/
        learning-paths/
        progress/
        content/
        completion/
```

## Design System

- Dark sidebar `#1B1F2A`, purple header gradient `#6A1B9A → #55157D`
- 12px rounded cards, soft shadows, hover elevation
- Responsive breakpoints: Mobile (<768px), Tablet (768–1024px),
  Laptop (1024–1440px), Desktop (>1440px)
- Sidebar collapses to icon rail on toggle, becomes an off-canvas drawer
  with hamburger trigger on mobile
- Enrollment table automatically converts to stacked cards on mobile
- Keyboard-navigable, ARIA-labelled interactive controls, visible focus rings

## Notes

- All charts (line, bar, donut, circular progress) are hand-built
  lightweight SVG/CSS components with zero extra chart dependencies.
- Images use placeholder URLs from `picsum.photos` / `ui-avatars.com`.
- This milestone intentionally excludes Spring Boot, PostgreSQL, Kafka,
  Keycloak, and any other backend concern per the project brief — those
  belong to later milestones of SkillSphere Nexus.
