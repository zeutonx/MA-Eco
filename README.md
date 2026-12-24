# Econ Notes

Independent MA Economics entrance practice for Tribhuvan University. Open index.html directly or serve this directory as static files. There is no build, tracking or external script dependency.

## Study

- Study includes 134 lessons, including 24 worked examples, and 40 flashcards across eight chapters.
- Practice offers 4,160 questions in six levels. Each chapter includes five levels of 100 questions, then four sets of five expert case questions. The new cases sit outside the 80 fixed mock papers. Use Find a question to search by keyword or reference such as 5.120.
- Mock exams 1–4 retain the original bank. The 76 extended papers include more challenging exercises. Each paper has 50 questions, a 60-minute practice clock and no wrong-answer penalty. These are study settings. Consult official TU instructions for your sitting.
- Review lets you revisit unseen or flagged flashcards and stores mistakes and up to 80 submissions in local storage for this browser and origin. The clock keeps running after leaving an exam.

## Update a chapter

1. Open editor.html alongside the eight chapter files. Choose a chapter and locate the question by keyword, number or level. The same reference is shown in practice.
2. Back up the original. Edit the question or use Add question. Enter the correct answer first and give a separate explanation for each choice plus a tip. The study site shuffles the options.
3. Save in the editor, download the updated chapter and replace its namesake in the repository. Editing in the browser alone changes no public files.
4. Run node audit.cjs in the project directory. Open the site locally to review the change, then commit the replacement. A separately hosted copy also needs redeployment.

Each chapter file registers a JSON object using bank.push(...). Notes are heading and body pairs. The last three entries also appear under Worked examples. Flashcards are prompt and answer pairs in cards. Each question row has ten strings in the order prompt, correct answer, three distractors, four corresponding explanations and tip. The sets array groups zero-based row IDs by level and set. Append rows instead of renumbering them to preserve saved progress. Appended questions appear in practice. The 80 fixed papers only use the original 500 slots per chapter.

## Quality checks

The audit checks schema, four distinct choices, every question assigned once in practice, and matching stems after stripping numeric values, punctuation, initial scenario labels separated by an em dash and standard rounding prompts. A collision needs review, particularly when a mathematical expression is the only difference. This check cannot prove conceptual uniqueness or verify the answer key. The bank includes related applications of recurring models. Some tasks ask for two calculations or a calculation and a conceptual judgment. Hypothetical Nepal cases are practice data.

The source PDFs are not redistributed. See Sources & exam format in the app for reference links and coverage.
