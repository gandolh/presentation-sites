---
title: What the prayer-request and legal-page briefs left
created: 2026-12-24
status: promoted
tags: [churchix, saloon, tests]
---

# What the prayer-request and legal-page briefs left

Promoted on 2026-12-24 to [task 63](../briefs/todo/63-the-words-check-reads-plain-text-too.md), [task
65](../briefs/todo/65-the-prayer-form-has-a-test-with-an-address-set.md) and [task
66](../briefs/blocked/66-without-scripts-the-parish-gives-its-address-not-a-form.md) (waits for its drawing).

Seen by the builder of briefs 53, 54 and 55 on 2026-12-24. Nothing here was changed.

- **With an email set and scripts off, the parish form opens an empty mail.** The line above it promises a filled one
  (`contact.astro` of the parish site). Today's content has no email, so the page shows the note and no form.
- **No automated test covers the prayer form's page script** or the page with an email set. Both were walked in a
  browser from a scratch copy.
- **The salon bots' test "streamed oversized body gets 413" fails about two times in ten,** and the root check with
  it. Promoted to [task 59](../briefs/done/59-the-413-reaches-the-sender-of-a-body-that-is-too-large.md).
- **`e2e/floor-words.spec.ts` catches a word glued to a link or an emphasis,** not two plain `{}` expressions side by
  side.
- **The wording of the prayer mail's body is the builder's:** "Nume:", "Email:" (left out when empty), a blank line,
  the message.

**Not tried by briefs 53, 54 and 55:** a real mail app, the other e2e specs, the image build.
