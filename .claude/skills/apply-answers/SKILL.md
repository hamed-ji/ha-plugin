---
name: apply-answers
description: Apply the user's answers from a card's REQUIREMENTS.questions.md (src/cards/<card-name>/) to its REQUIREMENTS.md, then regenerate the questions file with unanswered and newly raised questions. Use after the user has filled in answers produced by /review-card-requirement.
argument-hint: <card-name>
---

# Apply answers

Card name: `$ARGUMENTS` (for example `battery-card`).

Resolve the requirements file as `src/cards/<card-name>/REQUIREMENTS.md` and the questions file as `src/cards/<card-name>/REQUIREMENTS.questions.md`. If that folder doesn't exist but `src/cards/<card-name>-card/` does, use that. If no card name was given, or the files can't be found, list the folders under `src/cards/` and ask the user which card to use.

## Steps

1. Read the requirements file and its questions file. If the questions file is missing, tell the user to run `/review-card-requirement` first.
2. Parse every question. Its answer is the text between `**Answer:**` and the next `###` or `##` heading, leaving out the `Suggested default:` line, which belongs to the question, not the answer. Treat an answer as empty if it is only whitespace.
3. Sort each question into one of these:
   - **Answered**: has a clear answer. "yes", "ok" or "default" means accept the suggested default.
   - **Unanswered**: blank. Carry it over unchanged.
   - **Unclear**: the answer is ambiguous, contradicts another answer or the doc, or raises a new issue. Turn it into a follow-up question.
4. Update the requirements file with every answered question:
   - Put each decision in the section it belongs to and write it as requirement text, not as Q&A. Don't paste answers verbatim if they need tidying.
   - Replace vague wording that an answer resolved. Remove content that an answer made obsolete.
   - Keep the document's existing structure and style. Do not rewrite unrelated parts.
   - If the doc has a "Decisions", "Changelog" or "Open questions" section, keep it consistent with the changes.
5. Delete the old questions file, so `/review-card-requirement` can write a new one.
6. Ask the user whether they want to re-review the updated requirements file. The default answer is yes: treat a blank reply, "yes", "ok" or "default" as yes.
   - If yes, run `/review-card-requirement <card-name>` with the Skill tool. It writes a new `REQUIREMENTS.questions.md` with the gaps it finds. Skip its Finish report; you report in Finish below.
   - If no, write a new `REQUIREMENTS.questions.md` yourself, using the format and rules defined in `/review-card-requirement`, and raise no new questions.
7. Add the carried-over and follow-up questions to the new questions file, keeping the format and rules of `/review-card-requirement`:
   - Unanswered questions keep their category and wording. Give each follow-up a category, and put "Previous answer: '...'" and what is still unclear in its context.
   - Drop any new question from the re-review that duplicates a carried-over or follow-up question.
   - Within each category, order them: unanswered questions, then follow-ups, then new questions from the re-review. Renumber all questions sequentially across the file.

   If no questions are left, delete the new file and tell the user the requirements look complete instead.

## Finish

Report:
- How many answers were applied, and a one-line summary of each change to the requirements file
- How many questions were carried over, how many are follow-ups, and how many are new, and how many are in each category (Critical, Important, Suggestions)
- The path to the new questions file, or a note that no questions remain
