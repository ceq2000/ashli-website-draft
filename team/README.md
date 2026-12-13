# The team: 20 role skills + house rules, for any vertical

This is the full Choga agent team, copied on 2026-12-13 from the Choga migration package (2 December) and the Choga go-live check (5 December), and made **vertical-neutral**. The roles, outputs, checklists and handoffs are kept. Everything that belonged to Choga or VictoriAnn (names, facts, laws, colours, targets, the Yoga Alliance route) moved into a per-vertical **brand profile**.

- Skills: `.claude/skills/<skill>/SKILL.md` (Claude Code loads them automatically in any session that has this repository checked out on a branch that contains them).
- Shared rules: `team/house-rules.md` (also packaged as the `team-house-rules` skill).
- Brand profiles: `team/verticals/`
  - `my-image.md`: Ashli Sartorelli, the first vertical (pro bono).
  - `choga.md`: reference snapshot of the Choga specifics (commercial worked example; the Choga project stays the source of truth).
  - `_template.md`: copy this for each new vertical.

## Roster

| Group | Skill | Was (Choga) |
|---|---|---|
| Business W1 | team-program-director | victoria-edutainment-program-director |
| | team-research-analyst | victoria-edutainment-research-analyst |
| | team-brand-strategist | victoria-edutainment-brand-strategist |
| | team-content-editor | victoria-edutainment-content-editor |
| | team-compliance-reviewer | victoria-edutainment-compliance-reviewer |
| Business W2 | team-seo-specialist | victoria-edutainment-seo-specialist |
| | team-video-social-producer | victoria-edutainment-video-social-producer |
| | team-email-growth | victoria-edutainment-email-growth |
| | team-analytics-lead | victoria-edutainment-analytics-lead |
| | team-community-manager | victoria-edutainment-community-manager |
| Business W3 | team-revenue-consultant | victoria-edutainment-revenue-consultant |
| Quality gate | team-go-live-check | victoria-edutainment-go-live-check |
| Design and web | team-graphic-designer | victoria-edutainment-graphic-designer |
| | team-web-designer | victoria-edutainment-web-designer |
| | team-web-developer | victoria-edutainment-web-developer |
| Training | training-curriculum-designer | choga-manual-curriculum-designer |
| | training-technical-writer | choga-manual-technical-writer |
| | training-safety-reviewer | choga-manual-safety-reviewer |
| | training-instructional-designer | choga-manual-instructional-designer |
| | training-certification-planner | choga-manual-certification-planner |
| House rules | team-house-rules (+ `team/house-rules.md`) | victoria-edutainment-house-rules |

What changed in every role: a "Before you start" step (house rules → brand profile → project memory), brand specifics replaced by `<from the profile>` slots, multilingual and counselling/financial claims treated alongside health claims, and pro bono vs commercial handled by the profile's commercial status. Revenue and pricing roles are kept in full for commercial verticals.

## The three earlier Ashli skills
`ashli-program-director`, `ashli-creative-studio` and `ashli-go-live-check` were proposed on 2026-12-13 but never saved. This set replaces them:
- ashli-program-director → `team-program-director` (team review, waves, the practitioner's time) + `team/verticals/my-image.md` (the charter).
- ashli-creative-studio → `team-content-editor`, `team-graphic-designer`, `team-web-designer`, `team-web-developer`, `team-email-growth`.
- ashli-go-live-check → `team-go-live-check` + `team-compliance-reviewer` (counselling language, FADP/GDPR and "lawyer to check" now come from the My Image profile).

## Adding a vertical
1. Copy `team/verticals/_template.md` to `team/verticals/<slug>.md` and fill it in (leave gaps as `[OPEN DECISION: ...]`).
2. Set its commercial status, approvers, claims domain, privacy laws, languages and scoreboard.
3. Pick its Wave 1 roles in section 11. Add the training team only if it certifies others.
4. Save a one-line pointer in project memory.

## Using the skills elsewhere
Each skill is also packaged as its own upload zip (unique names, so nothing overwrites) in the project files folder `team-skills/upload-zips/`. Upload them in claude.ai under Settings > Capabilities > Skills to use them in any project; there, put the brand profile in that project's memory.
