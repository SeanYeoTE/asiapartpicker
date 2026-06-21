# ponytail-review: Over-Engineering Detector

Scan the current diff for code that can be deleted or simplified. This is not a correctness review — correctness, security, and performance belong in standard review. This targets **complexity with no functional purpose**.

## Four Categories of Waste

- **stdlib** — hand-rolled thing the standard library already ships
- **native** — dependency or custom code duplicating a platform feature
- **yagni** — abstraction with a single implementation, or unused config
- **delete** — dead code, speculative features, commented-out blocks
- **shrink** — logic that does the same thing in fewer lines

## Output Format

One finding per line:
```
L<line>: <tag>: <what>. <replacement>.
```

Example:
```
L42: native: moment.js imported for one date format. Use Intl.DateTimeFormat — 0 deps.
L87: yagni: IPartRepository interface has one implementation. Delete the interface.
L103: delete: commented-out fetchParts() block. Remove it.

net: -47 lines possible.
```

If the diff is already lean: **"Lean already. Ship."**

## Scope

Only flag over-engineering. Do NOT comment on:
- Correctness bugs
- Security issues
- Performance
- Style preferences
