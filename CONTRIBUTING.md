# Pull requests and releases

Use a Conventional Commit title such as `fix(docker): correct file permissions`.
The `conventional-title` check validates the PR title only. Individual commits
are unchecked. The main branch currently allows direct pushes and merges
with a failed check. Wait for a passing check before merging.

| PR title or body | Version bump |
| --- | --- |
| `fix: correct the page title` or another non-feature type | Patch |
| `feat(site): add a gallery` | Minor |
| `feat!: remove an endpoint` or a body line starting with `BREAKING CHANGE:` or `BREAKING-CHANGE:` | Major |

Breaking changes take precedence. The title check accepts build, chore, ci,
docs, feat, fix, perf, refactor, revert, style and test. A scope is optional.

Merging a non-Dependabot PR runs Release, which creates a bare semantic
version tag and calls Docker Image CI for arm64 and amd64. For a manual
release, dispatch Release from main with the intended bump. Avoid overlapping
releases. Direct pushes do not trigger the merge workflow.

To make this mandatory, protect main with a pull request requirement and
require the `conventional-title` status check. Review bypass permissions too.
See [GitHub branch protection](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches).

This public repository can enable branch protection on GitHub Free.
