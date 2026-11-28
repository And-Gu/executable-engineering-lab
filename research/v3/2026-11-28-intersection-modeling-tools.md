---
id: EEL-R-2026-11-28-117
date: 2026-11-28
publication: background-only
chapters: [2]
tags: [SysML, modeling tools, versioning, Document as Code]
---

# System modeling tools and source access

<!-- EEL_RESEARCH_NOT_FOR_PUBLICATION -->

Primary sources checked November 28, 2026 for [issue #117](https://github.com/And-Gu/executable-engineering-lab/issues/117).

| Source | What the source supports in Chapter 2 |
| --- | --- |
| [OMG Systems Modeling Language 2.0](https://www.omg.org/spec/SysML/2.0) | SysML v2 supplies textual and graphical notation for describing system elements. See the language specification §§7.6 and 7.11 for part definitions and usages. The course generates its small view from the Chapter 2 text. |
| Dassault Systèmes 2026x [Cameo Systems Modeler release notes](https://docs.nomagic.com/VN/2026x/magic-cyber-systems-engineer-cameo-systems-modeler-272747234.html) and [collaborative modeling guide](https://docs.nomagic.com/CM/2026x/client-side-collaborative-modeling-documentation-256442384.html) | Cameo supports Teamwork Cloud projects. Those server projects have permission settings and numbered versions. A tag can record a version's status, such as approval. |
| Dassault Systèmes 2026x [SysML v2 plugin documentation on local projects](https://docs.nomagic.com/SYSML2P/2026x/managing-local-projects-278724936.html) | The plugin uses a local repository for working projects. Its `.mdszip` export can include the project and its dependencies. |
| Sensmetry [Syside Editor essentials](https://docs.sensmetry.com/0.10.3/editor/essentials/) | Syside Editor works with textual `.sysml` files in Visual Studio Code. Keeping those files in Git with related code and data is an example of a team's workflow. |
| [Document-as-Code Lab, Structure Makes Information Actionable](https://and-gu.github.io/document-as-code-lab/chapters/05-structured-content/#from-fields-to-useful-views) | The companion lesson illustrates how maintained fields support several views and why teams need shared meanings. |

The monthly modeling review and the more frequent software changes are hypothetical team practices. The example uses them to illustrate why a workspace needs to identify and expose the applicable model revision.
