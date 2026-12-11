# RepoAI UI review

## Grading rubric

Grade each check as pass, fail, or unverified. Pass requires observed behavior or an inspected implementation, with browser evidence for interaction and layout checks. A section passes when all applicable checks pass. Record failures by user impact, fix them, and repeat the affected checks. Keep unverified cases visible in the final report.

| Area | Acceptance checks |
| --- | --- |
| First visit and orientation | Brand, source link, theme control and footer are legible and identifiable. The heading explains the task. Preview questions read as examples. The repository field, public repository requirement, supported languages and primary action are discoverable. |
| Repository entry | Typing, keyboard submission, invalid input, corrections and example selection work. Examples populate the field and restore focus. Loading prevents duplicate requests and communicates elapsed work. Errors stay associated with the attempted repository and offer an appropriate recovery path. |
| Workspace and navigation | The toolbar identifies the repository. The initial screen offers actionable starters and a custom question. History appears when useful, identifies the current answer, supports jumping both ways and remains usable with many or long questions. Switching repositories restores the entry flow. |
| Asking and reading | Enter submits and Shift+Enter inserts a line. Drafting while pending works. Answers, code, errors, retry and loading are distinct. Reading width, headings, spacing and wrapping support scanning. A reload or navigation must not silently contradict visible state or present another repository's answers. |
| Aesthetic hierarchy | Each surface has a clear primary action. Type, spacing, color and controls use consistent roles. Text earns its space. Inspect alignment, truncation, long content, and empty or disabled states in both themes. |
| Accessibility | Normal text reaches 4.5:1 contrast and large text and essential control indicators reach 3:1. Status and selection have cues beyond color. Controls have accessible names, logical tab order, visible focus and comfortable 44px targets. Errors and async status are available to assistive technology. |
| Responsive behavior | Check 320px, a typical phone, tablet and desktop. No page-level horizontal overflow, clipped essential actions, or inaccessible content. Check internal scrolling, history, composer and long code. |
| Motion and continuity | Theme changes, screen transitions, progress and answer insertion preserve focus and orientation. Loading visibly ends. Reduced motion suppresses decorative transitions and smooth scrolling. No stuck indicators, layout jumps that displace active controls, or duplicate submissions. |

## Review ownership

The lead owns this rubric, integration and final disposition. The entry specialist covers the entire start and indexing flow. The workspace specialist covers all reading, asking and navigation states. The visual systems specialist covers cross-screen contrast, motion, focus and responsive styling. Independent QA exercises the integrated result with the same criteria.

## Findings and evidence

| Area | What changed and how it was checked |
| --- | --- |
| First visit and orientation | The heading describes the repository workflow. The URL label stays visible, language support is beside the field, and the preview shows actual questions. Header links, footer attribution, theme control and layout were reviewed at four widths. |
| Repository entry | Invalid URLs return focus to the field. Errors from the server preserve the valid URL and offer Retry indexing. Indexing progress replaces the helper text beside the field. Browser checks covered correction, example selection, elapsed feedback, duplicate prevention and retry. |
| Workspace and navigation | The repository name is the page heading. The history rail appears after the first question. Reload restores the current repository's history and makes interrupted questions retryable. A specialist checked 13 saved questions and jumps to the first, tenth and last answers. |
| Asking and reading | The composer supports multiline entry and drafting during a request. Empty responses offer a retry. Answers render common headings, bullet lists, emphasis and fenced code. The fixed claim of five supporting passages was removed because the server does not report that count. |
| Aesthetic hierarchy | Start-screen examples have button boundaries. Empty workspace navigation and redundant introductory text were removed. Desktop history previews use two lines, with the full question available in the answer heading and accessible control name. |
| Accessibility | The lowest measured muted-text contrast across base surfaces was 5.19:1 in light mode and 5.76:1 in dark mode. Essential field and button edges reached 3.50:1 and 3.78:1. Current history has an underline and heavier text. Keyboard checks covered skip links, focused input, submission, retry and return focus. Live regions, control names and error associations were inspected in code. |
| Responsive behavior | Tested widths were 320, 390, 768 and 1440 pixels. Long code scrolls within its block. Desktop history uses a sidebar and mobile history scrolls horizontally. QA checked document overflow, composer visibility and history navigation. |
| Motion and continuity | The repository field stays stationary during focus and blur. Colors update together when switching theme. Keyboard and touch checks covered both directions of workspace navigation. Reduced-motion emulation covered scrolling and decorative animation. |

The local preview uses a development proxy for the API, including its health check. UI queries carry the repository URL. The backend filters retrieval by that URL and returns a recovery message for an outdated index. Isolated service checks exercised index tagging, matching retrieval, stale-index handling and compatibility with older API callers. Previously indexed passages without repository metadata require reindexing for scoped queries.

Browser interaction checks used controlled indexing and answer responses. Live provider calls, physical mobile devices, screen-reader speech output and browsers outside Chromium were unverified.

## Independent QA disposition

All eight areas passed within the tested browser scope. The first integrated run exposed a responsive history defect. Resizing from desktop to phone could hide the currently selected question. The rail now reveals the selected item after a resize. QA repeated the desktop-to-phone transition and confirmed the current question remained visible.

The final run exercised nine intercepted POST requests, including failures and retries, with zero uncaught JavaScript exceptions. The frontend production build, lint, both repository URL tests and the diff whitespace check passed.
