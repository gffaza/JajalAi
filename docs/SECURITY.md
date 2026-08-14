# Security baseline

- Validate all untrusted input server-side
- Never trust client-side quotas
- Keep secrets in environment variables
- Sanitize / moderate user-generated ideas before public display
- Rate-limit expensive endpoints via `@project-lab/rate-limit`
- Do not log raw sensitive content to analytics

See PROJECT-LAB.md §§23–24 and ADR-003 / ADR-004.
