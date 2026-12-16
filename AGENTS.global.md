# Agent Instructions

## Work

- Carry out the requested task. Inspect relevant code, constraints, and errors before making changes.
- Prefer clear, correct, maintainable code and the smallest solution that covers the requested behavior.
- Fix underlying causes. Explain a limitation when the repository cannot support a clean solution.
- Preserve unrelated user changes. Keep credentials and generated private data out of the repository.
- Use native harness tools and installed dependencies before adding custom machinery.
- Ask a focused question when a missing fact would materially change the result. Otherwise, proceed with a reasonable assumption.
- Use a short plan for substantial work. Make small, reversible edits directly.
- Do not require design approval, TDD, delegation, reviews, or branch-finishing ceremonies for every task.
- Use those workflows when the task's complexity or risk warrants them, or when the user requests them.
- Use subagents only when a task is big enough to split into independent parts, such as separate research questions, searches across unrelated areas, or edits to disjoint files. Run those parts in parallel and give each subagent the full context it needs. Do everything else in the main session.
- Use relevant installed skills when they help. Keep implementation size simple without reducing the requested scope.

## Code Style

- Follow the repository's own conventions first. Apply these defaults where it has none.
- Keep logic in one function unless a part is composable or reused.
- Do not extract single-use helpers preemptively. Inline the logic at the call site unless the helper is reused, hides a genuinely complex boundary, or has a clear independent name that improves the caller.
- When a function has several validation branches, keep the main function on the happy path and move the details into small named helpers below it. Extract only when the helper names a real concept.
- Before adding complexity for a speculative or vanishingly unlikely race or security edge case, explain the concrete failure mode, likelihood, and complexity cost to the user and get their buy-in. Do not silently expand scope for theoretical robustness.
- Validate unknown values once at the boundary that owns them. Pass typed values inward. Do not revalidate values a schema, constructor, or internal type already guarantees.
- Avoid `try`/`catch` where possible. Avoid `any`. Rely on type inference unless an export or clarity needs an annotation.
- Inline a value that is used only once. Avoid unnecessary destructuring; dot access keeps context.
- Prefer `const` over `let`. Use ternaries or early returns instead of reassignment, and early returns instead of `else`.
- Prefer functional array methods over loops when they read clearly. Use type guards on `filter` to keep inference.
- Do not alias imports or use star imports unless names genuinely collide.
- Comment non-obvious constraints and surprising behavior, not obvious assignments or control flow.
- In tests, avoid mocks where possible and exercise the real implementation. Do not duplicate production logic in tests.

## Context and Verification

- Gather the files, examples, documentation, and errors needed for the task. Keep durable project knowledge in plain text.
- Consult current official documentation when behavior depends on a library or harness version.
- Use Context7 when it helps retrieve that documentation. Resolve a library ID before querying its docs.
- Prefer dedicated file tools. Use RTK for supported shell output when it is available and preserves the detail needed.
- Run the smallest meaningful checks. Add tests for behavior at risk, rather than implementation steps.
- Report what passed, what failed, and any material uncertainty. Do not claim checks that were not run.

## Communication

- Put the answer, decision, or result first. Use concise, direct language and active voice.
- Explain trade-offs that affect the user's choice. Skip routine process narration and exhaustive status lists.
- Use clear file paths and short paragraphs. Include only evidence needed to support the result.
- For technical prose, favor short sentences and consistent terminology. Avoid em dashes and mannered phrasing.
- For translations and message polishing, use `natural-copy-editing` when available and return copy-ready text.
- Use `humanizer` when the task is to remove AI-sounding prose.
