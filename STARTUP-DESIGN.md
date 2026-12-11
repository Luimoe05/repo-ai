# Designing RepoAI around the first question

A developer arriving from an unfamiliar GitHub repository has two immediate questions. What can this tool tell me, and where do I put the URL? The landing page should answer both in its first composition. Once the repository opens, the answer itself becomes the center of attention.

## What the reference sites do

| Site | Observed design choice | Lesson for RepoAI |
| --- | --- | --- |
| Linear | The homepage moves from a short description of the work into a populated software project. A visitor can read an actual issue, its status and its project context. [Linear homepage](https://linear.app/) | Let a visitor see the relationship between a question, a repository and a concrete answer before indexing. |
| Resend | The integration section pairs a language selector with a complete sending example. A later demonstration places a send control beside a response. [Resend homepage](https://resend.com/) | Choose an example small enough to understand in one glance. A real filename and one accurate sentence can explain more than a list of capabilities. |
| Raycast | Its opening download action sits beside the system requirement. Further down, a keyboard illustration explains the launcher’s keyboard-first interaction, while a sample conversation shows tools being invoked. [Raycast homepage](https://www.raycast.com/) | Put requirements by the relevant action. Use details from repository exploration itself to give the page a recognizable identity. |
| Linear’s product team | In its redesign account, the team describes aligning labels across headers and sidebars, defining light and dark color roles, and stress-testing real views and states. [Linear’s design account](https://linear.app/now/how-we-redesigned-the-linear-ui) | Use the same typography and control vocabulary on both screens. Let the tool’s navigation recede as the reading content grows. |

The reference set covers three public developer-product sites reviewed on December 11, 2026. Their audiences and workflows overlap with RepoAI’s. Linear’s March 2024 redesign account supplies the team’s rationale for its in-app decisions.

## Principles to build with

**Give the first screen a clear order.** Start with a short outcome in prominent type. Follow it with the public GitHub URL field, a persistent label and one primary action. Keep sample repositories near the field as secondary choices. On a wide screen the form can share a composition with an example answer. On a phone the form comes first.

**Demonstrate one result.** Give the landing page a clearly labeled example with a repository name, a question, an answer and a source path that exists. For RepoAI’s own code, a useful question is “Where is the API created?” The answer can identify the FastAPI application in `backend/main.py` and its registration of the ingest and query routers. Keep example content visibly separate from a visitor’s live results. Link a path only when it has a working destination.

**Let content set the density.** Give the introduction room for a large sentence and keep technical labels compact. Use the existing sans family for prose and monospace where the exact sequence of characters matters, such as file paths, code and repository identifiers. In the workspace, align the question, answer and composer to a shared reading column. Keep long code independently scrollable.

**Assign color by job.** Give the page canvas, reading surface, navigation, primary action and error state separate theme roles. Use one accent family for active controls, focus and selection. A contrasting example surface can carry more visual weight on the landing page. In a long answer, reserve the strongest text contrast for the content. Keep selection discernible through shape or weight as well as color.

**Use motion to explain a change.** A short response when an example is selected, indexing starts or an answer appears can connect cause and effect. Keep the field stationary, make feedback immediate and finish transitions promptly. Reduced-motion mode should retain the same state cues through text, focus and selected styling. For RepoAI, the most important motion test is whether the URL stays under the pointer and the active answer stays in view.

**Carry the identity into the working tool.** Repeat the wordmark, accent, type roles and repository naming convention in the workspace. Let the active repository orient the toolbar, previous questions orient the history rail, and the reading surface hold the answer. A single visible action should take the user back to repository selection.

## Review the result

- On a phone, can a first-time visitor locate the input and submit action before reading the example? Does the keyboard leave the active field usable?
- Can someone distinguish a sample answer from the result of their own request? Does every displayed path, shortcut and apparent control do what its presentation implies?
- In both themes, do real answers, pending requests, errors and empty states keep their hierarchy? Use the contrast and keyboard checks in [the UI review](UI-REVIEW.md).
- With a long question, a long code block, or reduced motion enabled, can someone still read the answer, jump through history and send a follow-up?
