# Working with research sources

These public repository notes hold research for editors. The site publishes the approved article and excludes background notes from its pages. Use the [research index](INDEX.md) to find a study, standard or source note.

## Adding a source

1. Place the note in this directory or an appropriate topic directory. Record its ID, date, topic, stable source URL or DOI, the claim it supports and its limits. Include `publication: background-only` and the marker `EEL_RESEARCH_NOT_FOR_PUBLICATION`. Link the note in the index.
2. Check the primary source and date. For a numerical result, record the population, comparison, units, method and limitations. For a quotation, verify the exact wording and context. Distinguish measured results, standards, vendor descriptions and forecasts.
3. When a consequential source changes, identify the affected passage and check the revised finding. For a tool claim, compare the documented release with the release described in the article. Preserve a revision-specific link when it establishes what engineers actually inspected.
4. Check an editorial change through the repository’s [delivery workflow](../README.md#delivery-commands-and-ownership). The site build runs `npm run research:check` to guard the separation between notes and public pages.
