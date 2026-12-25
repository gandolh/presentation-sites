# Maintaining the ImbatranimOS page

Run everything from the repo root.

## When ImbatranimOS changes

Every sentence on the page is a claim about ImbatranimOS at one commit, which the footer names. To bring it up to date:

1. Check the claims you touch against the new commit in
   [claims.md](../../../design/imbatranimos/claims.md), and write the commit and the date there.
2. Change the words in [src/content/page.ts](../src/content/page.ts). All the copy is in that file.
3. Compare the three install lines with ImbatranimOS's README. They are copied from it character for character.
4. Take again any picture that no longer matches, the way [shots.md](shots.md) says.
5. Change the footer's commit and date.

## The browser tests

```bash
npm run imbatranimos:build && SITES=imbatranimos npx playwright test -c e2e
```

That covers the checks every site shares and [e2e/imbatranimos.spec.ts](../../../e2e/imbatranimos.spec.ts). The contrast
check reads the built site, so build first, without `PUBLIC_BASE`.

## Building for the server

```bash
PUBLIC_BASE=/imbatranim-os npm run imbatranimos:build
```

`PUBLIC_SITE` sets the origin for the canonical link, the social card and the footer's docs link. Without it they say
`https://example.com`.

The footer links to `/imbatranim-os/docs/`. Those docs belong to ImbatranimOS, not to this site, so a deploy has to keep
serving them beside the page.
