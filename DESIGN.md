# RepoAI interface foundations

The landing page introduces repository exploration to a developer reading unfamiliar code. The answer workspace supports a longer session of reading, asking and returning to earlier questions. The research behind these decisions is in [Designing RepoAI around the first question](STARTUP-DESIGN.md).

## Composition

The wide landing page pairs a left-aligned introduction and repository field with a worked example. The example identifies the repository, poses a question and answers it with a traceable source file. Its small diagram illustrates the two FastAPI routes in RepoAI’s own backend. The underlined file path opens the implementation on GitHub.

At widths of 1000px or less, the form precedes the example in one column. At 740px or less, the submit button sits below the URL. Sample repository buttons populate and focus the field so visitors can review their selection before indexing.

## Color and type

In daylight, the page uses a warm off-white canvas, ink-green type and a dense forest-green example surface. The pale lime diagram identifies the application's entry point and traces its two routes. In the alternate dark theme, the reading surface becomes deep green and the primary interaction color becomes lime. The saved theme preference persists across visits.

Use the semantic OKLCH roles in frontend/src/index.css for text, primary actions, control edges, focus, errors and the worked example. Errors carry a text label. Selected questions use weight and an underline alongside color.

Self-hosted Manrope gives the headline a compact silhouette and keeps the answer prose legible. The introduction ranges from 43px on small phones to 88px on large displays. Use native monospace for code, paths, repository identifiers in the toolbar and question numbers. Constrain answer text to 70ch. Code blocks scroll independently when a line exceeds that width.

## Workspace

The wordmark, repository toolbar and theme controls carry across both screens. The active repository names the workspace. Starter questions introduce the empty reading surface. Once a question has been asked, its numbered history entry links to the corresponding answer. Mobile history scrolls horizontally. The composer shares the reading column’s alignment and keeps space for the submit action as a draft grows.

## Interaction and motion

Use short transform and opacity transitions to connect changes of state. Give incoming answers a 180ms reveal. Use a shared wordmark during supported view transitions. Keep the repository field stationary and show indexing progress in its helper region. Honor reduced motion for entry, progress, scrolling and response feedback.

Retain visible focus, labeled fields, minimum 44px action targets, keyboard submission and a multiline shortcut. Show the elapsed indexing time and offer a retry beside failed input. The composer remains editable while an answer is pending.
