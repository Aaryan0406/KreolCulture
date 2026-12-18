# Mentor-owned Shared Core — Integration Only

The task explicitly says to use the mentor-built shared core and not rebuild it.
This folder is intentionally a documentation placeholder, not a replacement.

When the mentor shares the actual source, place or link the approved shared
folders according to the team's repository convention. Then:

1. Import the mentor-owned API client/service instead of creating a competing one.
2. Use the mentor-owned login middleware and entry services.
3. Use only the shared endpoints listed in DOCX Section 19 (not available yet).
4. Confirm token handling, error format, and role names with the mentor.
5. Do not copy secrets or environment files into Git.

Expected integration points:
- API client/base URL
- Login/authentication helper
- Route protection / login middleware
- Shared entry services
- Common UI components and utilities

Do not assume endpoint names, request bodies, response formats, or database
fields until the mentor's implementation/specification is available.
