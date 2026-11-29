# Grammar Explorer

## Register question banks for Test Me

- Keep learner questions in `src/data/`. Register each new Practice bank in `PRACTICE_BANKS` and each new Mastery bank in `MASTERY_BANKS` in `src/data/questionBanks.ts`. Use the corresponding `GrammarModule` or punctuation topic as the key. Register each bank once, including each strand of a multi-strand module. The regular modes and Test Me read these same banks.
- Adding questions to an already registered bank automatically makes them eligible for Test Me. Keep question IDs stable and unique within their bank.
- When adding a new parent topic with multiple strands, update `topicFamily` in `src/features/testMe/testQuestions.ts` so its strands share the parent topic's allocation. An independent topic is grouped automatically.
- Test Me includes automatically marked questions. Keep open-ended `WRITTEN_RESPONSE` prompts that are compared with an example in Mastery. Exclude any future manually marked format from Test Me. Reuse the shared question views and update the duplicate check when adding a new automatically marked format.
- Verify that new automatically marked questions can be drawn in Test Me, that every supported length has unique questions, and that the draw covers several topics and stays close to half Practice and half Mastery.
