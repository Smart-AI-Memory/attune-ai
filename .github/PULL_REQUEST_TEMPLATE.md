## Description

<!-- Provide a clear and concise description of your changes -->

## Type of Change

<!-- Mark the relevant option with an 'x' -->

- [ ] 🐛 Bug fix (non-breaking change which fixes an issue)
- [ ] ✨ New feature (non-breaking change which adds functionality)
- [ ] 💥 Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] 📝 Documentation update
- [ ] 🎨 Code style update (formatting, renaming)
- [ ] ♻️ Refactoring (no functional changes)
- [ ] ⚡ Performance improvement
- [ ] ✅ Test update
- [ ] 🔧 Build/config update
- [ ] 🔒 Security fix

## Related Issues

<!-- Link to related issues using #issue_number -->

Closes #
Related to #

## Changes Made

<!-- List the specific changes made in this PR -->

-
-
-

## Testing

<!-- Describe the tests you ran to verify your changes -->

- [ ] All existing tests pass
- [ ] Added new tests for new functionality
- [ ] Tested on multiple Python versions (3.10, 3.11, 3.12)
- [ ] Tested on multiple platforms (Linux, macOS, Windows)
- [ ] Manual testing performed

### Test Commands Run

```bash
# Example:
pytest tests/
pytest -m "not llm"  # Skip LLM tests that require API key
```

## Checklist

<!-- Mark completed items with an 'x' -->

- [ ] My code follows the project's code style (Black, Ruff)
- [ ] I have performed a self-review of my code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests pass locally with my changes
- [ ] Any dependent changes have been merged and published
- [ ] I have updated the CHANGELOG.md (if applicable)
- [ ] Pre-commit hooks pass without errors

## Screenshots (if applicable)

<!-- Add screenshots to help explain your changes -->

## Additional Context

<!-- Add any other context about the PR here -->

## License Acknowledgment

- [ ] I confirm that my contributions are made under the Apache License 2.0
- [ ] I have read and agree to the [Contributing Guidelines](../CONTRIBUTING.md)

---

**For Reviewers:**

- [ ] Code quality and style
- [ ] Test coverage
- [ ] Documentation updates
- [ ] Breaking changes identified
- [ ] Security considerations reviewed
- [ ] Performance impact assessed

## PR shepherding

Record the actual diff and its risk, exact head and base, merge method, required checks and
evidence, review decision, and any PR-specific exception or scope. Batch diagnosis and
preparation by blocker, but qualify and merge serially against actual `main`. Recheck after
either revision changes; a stale result is not readiness. Record full PR-range GitHub
signature verification when required. Tie checks to the exact head and expected check
app when pinned; distinguish pending, failed, skipped, and passed.

Classify the diff, not its label. Named, verified, low-risk documentation-only PRs may
use native auto-merge only when GitHub enforces every essential gate. Documentation
changing commands, permissions, or credentials needs appropriate human review.
Behavior changes require independent review and the owner’s explicit decision; never
use native auto-merge for them. Before acting, recheck the pinned repository, PR,
method, head, and base; after merging, verify the landed commit. Never bypass protections.
