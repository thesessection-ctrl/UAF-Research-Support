# UAF Research & Publication Support System

A new Next.js foundation for the Department of Library, University of Agriculture Faisalabad.

## Included in this first frontend milestone

- Responsive research-support workspace
- Overview dashboard
- Research service catalogue
- Service-specific request form
- Research Sources page (UAF Library, HEC Pakistan Research Repository, HEC National Digital Library, UAF Online Books Portal)
- My Projects / request tracking screen
- Workshops and contact sections
- Initial PostgreSQL schema for profiles, projects, payment submissions, files and project activity

## Run locally

1. Install Node.js (LTS).
2. Extract this project.
3. Open a terminal in the project folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open http://localhost:3000

## Important prototype limitations

This is the first frontend milestone. Request records are held in browser memory only and sample requests are illustrative. There is no live authentication, AG-number verification, database connection, payment verification, file upload, email notification or production admin access yet. Do not collect real student information or unpublished research documents in this prototype.

## Recommended next implementation milestones

1. Connect Supabase/PostgreSQL and configure Row Level Security.
2. Implement UAF AG-number verification and staff-issued accounts where required.
3. Add student, staff and admin role-based dashboards.
4. Add project creation and project-specific payment proof submission/verification.
5. Add private file storage, signed downloads, audit trail and backups.
6. Add staff assignment, status workflow, notifications and retention/archive policy.
7. Complete security review and obtain UAF approval before official deployment.

## Research integrity

The system is designed for consultation, training, research guidance, technical editing and publication support. It must not be used to fabricate data, citations or research findings, or to misrepresent authorship.
