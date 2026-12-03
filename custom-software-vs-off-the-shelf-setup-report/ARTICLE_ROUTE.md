# Article Route

**Final URL:** `/resources/guides/custom-software-vs-off-the-shelf-software`
**Full URL once published:** https://clickmastersartificialintelligencecompany.co.uk/resources/guides/custom-software-vs-off-the-shelf-software

## Why not `/resources/blog/custom-software-vs-off-the-shelf-software`
The brief asked to follow the existing convention if one exists. It does:

- **No blog article routes exist.** `app/resources/blog/` has only the hub (`page.jsx`, `content.ts`, `BlogExplorer.jsx`, `accents.js`), with no `[slug]` route.
- **Blog articles are published guides.** Every article on `/resources/blog` is a published guide from `app/resources/guides/_data/entries.ts`, served by `app/resources/guides/[slug]/page.jsx`. The blog hub lists them automatically.
- **A second route would duplicate the blog system.** Creating `/resources/blog/[slug]` would mean a second article system and a second URL pattern for the same kind of content, which the brief forbids.
- **The topic was already planned.** Inventory entry **H73** ("Build vs Buy Software", slug `build-vs-buy-software`, status planned, never published) was the approved owner of this topic, and **B17 "Custom Software vs Off-the-Shelf Software" had been merged into it**. A new separate entry would have created two articles competing for the same search intent. H73 was therefore **retargeted** to this brief's title, slug and description.

## Route checks
| Check | Result |
|---|---|
| Slug previously used? | No. `custom-software-vs-off-the-shelf-software` did not exist anywhere in `app/`. |
| Old slug `build-vs-buy-software` live? | No, it was never published (404 before and after). The one hidden reference to it, in the "Related guides" list of the published SRS guide, now points to the new slug and stays hidden until publication. |
| Production (`next build` + `next start`) | **404** (drafts are not generated) |
| Local development (`next dev`, localhost:3000) | **200**: draft preview with banner and `noindex, nofollow` |

To make the URL live, set H73's `status` to `"published"` and add `published`/`updated` dates, after the content is written.
