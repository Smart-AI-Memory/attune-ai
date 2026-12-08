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

- **Scope and risk:** Classify the actual diff, not its label. Record any PR-specific
  exception and its scope. Batch diagnosis and preparation by blocker, not approval
  or merge. Qualify and merge PRs one at a time against the current target-branch tip.
- **Evidence:** Record the repository, PR number, selected merge method, exact PR-head
  SHA, and actual current base-tip SHA. Record full PR-range GitHub signature
  verification when required. Tie check results to the exact head and trusted check
  app when one is pinned. Distinguish passed, pending, failed, and skipped; pending
  or skipped is not proof of a pass.
- **Native auto-merge:** A verified, low-risk docs-only PR is only a candidate.
  Patrick must explicitly approve native auto-merge for that named repository and
  PR with the selected merge method and exact current head and base. GitHub must
  enforce every essential gate for the approved scope. External results may inform
  human review but cannot stand in for a gate GitHub does not enforce. If approval
  or enforcement is missing, do not enroll the PR.
- **Human review:** Docs changing commands, permissions, or credentials require
  appropriate human review before eligibility is considered. Behavior changes
  require independent review and the owner's explicit merge decision; never enroll
  them in native auto-merge.
- **Before and after:** Immediately before enrollment or manual merge, recheck the
  repository, PR, method, head, and actual current base. If the head or base moved,
  stop and requalify; renew any approval pinned to the old revisions. Verify the
  landed commit afterward. Never bypass protections.
