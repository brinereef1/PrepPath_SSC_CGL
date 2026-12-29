# PrepPath for SSC CGL 2026

Open index.html in a modern browser. All lessons, questions, diagrams and illustrations are included. No account, server or build step is required. For static hosting, upload the files in this folder together. The external reference links require internet access.

## Start studying

1. Select your post group from the SSC CGL 2026 menu. All common papers includes Tier I and Tier II Paper I. Use All papers to include the specialist subjects.
2. Start the number line lesson and move the slider. Read the worked example and complete the lesson quiz.
3. Use the study plan to rotate subjects. A completed lesson records that you finished its quiz. Accuracy and mistakes are tracked separately.
4. Try the subject drills and timed mocks. Check missed and unanswered questions after a test. Use a full keyboard for the Data Entry Speed Test.
5. Open General Awareness and use the current affairs notebook to collect new events.

## Daily challenge

Finish a lesson quiz to include that topic in today's test. If you only read the lesson, use “Add to today’s test” below the examples. Submitting typing practice with text also includes the typing lesson. Open Daily challenge on the dashboard or study plan. Answer one question per distinct lesson. Use the numbers to revisit any answer, then submit from the final question. Each correct answer earns one point. Review explanations and open the lesson beside any missed question.

Repeating a lesson on a later day adds it to that day's test. Review the same topic twice in one day and it appears once. If you learn more after finishing, start another test to cover the expanded list. Retakes rotate through the questions for each lesson. The list resets at local midnight. The Challenge history shows up to 20 recent challenges from the latest 100 recorded sessions.

Progress and notes stay in browser storage. Keep the same file path and browser profile. Moving the file, clearing site data or using a private window can lose progress. For reliable long-term storage, use the same hosted origin. The question bank is finite. Original questions can appear again across attempts. News coverage is a selection from 2026, with links to the original sources. This is an independent study aid.

## Files

- index.html loads the style sheet and plain JavaScript files in dependency order.
- base.js defines subjects, lesson registration, display helpers and storage.
- math.js, language.js, world.js and special.js supply subject content.
- The five coach files add an explanation, a guided example, a common mistake and an independent question with a solution for each lesson. Match the subject key and lesson number when editing.
- visuals.js supplies the diagrams and interactive controls.
- daily.js tracks today's lessons and builds the challenge. The four bridge files supply a beginner introduction and an extra test question for every lesson, matched by lesson key.
- exam.js implements practice and mock timing, section locking and raw scoring.
- typing.js contains the typing exercise and approximate character comparison.
- app.js manages navigation, study plans, lessons, revision tools and the exam guide.
- mark.svg and hike.png are the site artwork.
- tests/check.cjs runs the logic checks with Node.js from the folder containing index.html. Run node tests/check.cjs. These checks use simulated page elements.

## Editing content

Each lesson calls add with its subject key, chapter, title, explanation, worked steps, exam tip, questions and visual labels. Each question contains the prompt, correct option, three distractors and explanation. The interface shuffles the choices. Append new lessons within each subject to preserve stored lesson identifiers. Review the mock selection and diagrams when moving any lessons.

## Official exam reference

The syllabus, exam scheme and scoring use sections 13 and 16 of the SSC Combined Graduate Level Examination 2026 notice. Check SSC for amendments and notices before your exam.

https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf
