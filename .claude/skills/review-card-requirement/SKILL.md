---
name: review-card-requirement
description: Review a card's REQUIREMENTS.md (src/cards/<card-name>/REQUIREMENTS.md) and write every open question into a companion questions file with default answer slots. Use when the user asks to review, critique, or find gaps in a card's requirements.
argument-hint: <card-name>
---

# Review card requirement

Card name: `$ARGUMENTS` (for example `battery-card`).

Resolve the requirements file as `src/cards/<card-name>/REQUIREMENTS.md`. If that folder doesn't exist but `src/cards/<card-name>-card/` does, use that. If no card name was given, or the file can't be found, list the folders under `src/cards/` and ask the user which card to review.

## Steps

1. Read the requirements file in full. Also read any code or docs it refers to, if they exist in the repo, so your questions are informed rather than generic.
2. Look for:
   - Ambiguity: words like "fast", "simple", "should", "etc." or unclear scope
   - Missing behavior: edge cases, errors, empty and loading states, limits
   - Contradictions between sections
   - Undefined terms, data, units, or formats
   - Missing acceptance criteria. How do we know the work is done?
   - Dependencies, assumptions, and non-functional needs (performance, accessibility, config, compatibility)
   - Colours and styling that don't fit the shared tokens in `src/styles/tokens.ts` (rules in `.claude/skills/card-style-tokens/SKILL.md`): raw colours instead of HA theme variables or semantic states, a state colour that means something different from the same colour in other cards, or states (low/high, charging/idle, unavailable) with no colour given
3. Write the questions file next to the requirements file, named `REQUIREMENTS.questions.md`. For example, `src/cards/battery-card/REQUIREMENTS.md` gets `src/cards/battery-card/REQUIREMENTS.questions.md`. If that file already exists, stop and tell the user to run `/apply-answers` first, or ask before you overwrite it.
4. Only ask questions that would change the requirements. Skip anything the document already answers. Where a sensible default exists, suggest it so the user can just reply "yes".
5. Give every question one severity level:
   - **Critical**: blocks implementation or would lead to building the wrong thing. For example contradictions, missing core behavior, or undefined data the card depends on.
   - **Important**: changes behavior or quality in a way that matters, but work could start on a stated assumption. For example edge cases, error, empty and loading states, limits, or acceptance criteria.
   - **Suggestions**: optional improvements or clarifications. For example polish, nice-to-have behavior, or wording that could be tighter.

## Questions file format

Use exactly this structure so `/apply-answers` can parse it:

```markdown
# Questions: <requirements file name>

Source: `<relative path to requirements file>`

Write your answer under each **Answer:** line. Leave it blank to skip for now.

## Critical

### Question 1
<Short question>
Section: <section or topic of the requirements doc it relates to>
<One or two lines of context: what is unclear and why it matters. Quote the requirement line if helpful.>

**Answer:**

Suggested default: <optional> Default answer for the question

## Important

### Question 2
...

## Suggestions

### Question 3
...
```

Rules:
- Always write the three category headings in this order: `## Critical`, `## Important`, `## Suggestions`.
- If a category has no questions, still write its heading, with nothing under it.
- Title every question `### Question X`, where X is its number. Number questions sequentially across the whole file (Question 1, Question 2, ...) in the order they appear, so Critical questions get the lowest numbers. Do not restart the numbering in each category.
- Put the short question on the line right after the title.
- Leave exactly one empty line after `**Answer:**`, then one more blank line before the next question or heading.

## Finish

Do not modify the requirements file. Tell the user the questions file path and how many questions there are in each category (Critical, Important, Suggestions), list the Critical questions in one line each (up to 3; if there are none, the top Important ones), and tell them to run `/apply-answers <card-name>` once they have answered.
