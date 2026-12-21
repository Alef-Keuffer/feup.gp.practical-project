# The PDFs name the repository

Grilling session, 2026-12-21. Trigger: do our PDFs reference the GitHub repository in a clear way? They did not.

Facts at the time (`main` at 895c5a2, the four PDFs downloaded from Pages):

- No PDF contains the repository address, <https://github.com/Alef-Keuffer/feup.gp.practical-project>. The repository is public.
- The only GitHub address in `deck.pdf` and `deck-handout.pdf` is the live demo on slide 5. `deck-notes.pdf` and `justification.pdf` have none.
- The PDFs cite repository files as plain text (`docs/mvp/final-prompt.md`, `ADR-0001`, `report/strategy.md`) without saying where they live. The MVP prompt is a graded item, and slide 5 gives only its path.

## Decisions

1. **Slide 5 shows the repository address.** Under "Built with AI", `docs/mvp/final-prompt.md` stays visible as it is now, because the prompt is a deliverable, and becomes a link to the file. The address `github.com/Alef-Keuffer/feup.gp.practical-project` is added beside it as visible, linked text, so it also works on paper. Backup slides only was rejected: a reader of the main slides would never see the address.
2. **The "Where each graded item is" backup gets one line** with the repository address and what it holds: MVP code, prompts, decision records and financial model. The "full references" backup stays for external sources only.
3. **In the deck, only the MVP prompt and the prompt log are linked,** by hand, on slide 5 and on the MVP prompt backup. ADR numbers stay as plain text: a link on each would add clutter.
4. **The notes of slide 5 give the repository address, with links to the prompt and the prompt log,** in one sentence. `deck-notes.pdf` holds only notes, so the slide changes do not reach it. The other notes stay as they are.
5. **The justification opens with a line under its title** saying that file paths and ADR numbers refer to the project repository, with its address.
6. **In the justification, a pandoc filter links every repository path and ADR number to its file.** The build fails if a cited file does not exist.
7. **Links to files point to `main`,** not to the commit the PDF was built from. This matches the README links, which always serve the latest build (`2026-12-20-readme-pdf-links.md`). The cost is accepted: a saved PDF's link breaks if the file later moves.

Agreed after the session, while writing the ticket (#274):

8. **Issue and PR numbers in the justification become links too,** such as "issue #124" and "PR #25". They appear on 10 lines. GitHub redirects an issue URL to the pull request when the number is one, so one URL form covers both. The build does not check that they exist.
9. **Links in the justification are coloured,** because uncoloured links look like ordinary text. Book citations, web links and footnote numbers are coloured too.
10. **`build-deck` also runs in full when a pull request deletes or renames any file.** A pull request that touches only `docs/` skipped the build, so renaming a cited file would pass and then break the next build. Pull requests that only add or edit files in `docs/` still skip.

No ADR: all of this is easy to reverse. No new glossary terms.
