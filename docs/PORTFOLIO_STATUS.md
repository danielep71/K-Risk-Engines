# 📊 Portfolio status evidence

[![portfolio refresh](https://img.shields.io/github/actions/workflow/status/danielep71/K-Risk-Engines/portfolio-refresh.yml?branch=main&style=flat-square&label=portfolio%20refresh)](https://github.com/danielep71/K-Risk-Engines/actions/workflows/portfolio-refresh.yml)

Proposed automatically from public project sources; reviewed on merge. Release availability and milestone progress do not establish model validity. This is a snapshot, not a live dashboard; follow the pinned source links for the captured revision and the project repository for newer evidence. Status paragraphs quote the source project: paths, issue numbers and references to “this repository” belong to that engine, not K-Risk-Engines. Presentation changes belong in the portfolio-refresh renderer; do not edit generated quotations or counts by hand.

<a id="saccr"></a>
## 🧩 K-SACCR

Version 1.3.7 is the current release: the 1.3.7 GitHub Release carries the workbook, the user manual and a pseudo-real example. The engine implements EU CRR and Basel CRE52. Basel rules are validated by the published CRE99 examples. The CRR rules that two sources exercise are validated: a bank&#x27;s production SA-CCR engine on a real portfolio (#667) and an independent implementation, the R package SACCR (#100). The other CRR rules are tested against illustrative values, not validated: see Validation and the methodology. 1.3.7 is the last public release. Development continues privately after it: later versions are not published in this repository, which stays public with its releases, source and history. Until 2027-12-31 it is in a security-only window: security reports are accepted and assessed, and no new feature is added.

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-SACCR/blob/4ab378145ce9f1db9df0ea8acae9f49d690e443b/README.md) — content SHA-256 `5ef92e56ad54bde0692ef44b85f0f63ec7568acb5b6a2c06a2014a5d903bf598`
- [docs/methodology/README.md](https://github.com/danielep71/K-SACCR/blob/4ab378145ce9f1db9df0ea8acae9f49d690e443b/docs/methodology/README.md) — content SHA-256 `c88af4629190b2bf9e52b2bfea7980a4884ae25796ba7b1e12f4d85991498af0`
- Published release: [v1.3.7](https://github.com/danielep71/K-SACCR/releases/tag/v1.3.7) (2026-12-31T12:16:02Z)

### 🏁 Milestones (tracking only)

- [v0.0.1 - Repo setup](https://github.com/danielep71/K-SACCR/milestone/1): closed; 12 closed / 0 open issues.
- [v1.0.0 - First Supported Excel Release](https://github.com/danielep71/K-SACCR/milestone/2): closed; 51 closed / 0 open issues.
- [v1.1.0 - CSV Import, Staging and Workbook Protection](https://github.com/danielep71/K-SACCR/milestone/3): closed; 32 closed / 0 open issues.
- [v1.2.0 - Excel Ribbon Interface](https://github.com/danielep71/K-SACCR/milestone/4): closed; 14 closed / 0 open issues.
- [v1.3.0 - Diagnostics and Independent Validation](https://github.com/danielep71/K-SACCR/milestone/5): closed; 59 closed / 0 open issues.
- [v1.4.0 - Engine Separation and Incremental EAD](https://github.com/danielep71/K-SACCR/milestone/6): open; 0 closed / 8 open issues.
- [v1.5.0 - Simplified SA-CCR](https://github.com/danielep71/K-SACCR/milestone/7): open; 0 closed / 3 open issues.
- [v1.7.0 - Original Exposure Method and Advanced Products](https://github.com/danielep71/K-SACCR/milestone/8): open; 0 closed / 2 open issues.
- v1.8.0 - Securities Financing Transactions: historical snapshot recorded open; 0 closed / 1 open issues. Milestone URL no longer available as of 2026-10-27.
- v1.9.0 - Regulatory CVA Risk: historical snapshot recorded open; 0 closed / 1 open issues. Milestone URL no longer available as of 2026-10-27.
- v1.10.0 - Risk-Weighted Assets and Capital: historical snapshot recorded open; 0 closed / 2 open issues. Milestone URL no longer available as of 2026-10-27.
- [v1.0.1 - Post release hardening](https://github.com/danielep71/K-SACCR/milestone/13): closed; 9 closed / 0 open issues.
- [v1.0.2 - Clearing Coverage and CCP Completeness](https://github.com/danielep71/K-SACCR/milestone/14): closed; 10 closed / 0 open issues.
- [v2.0.0 - Python Desktop Application](https://github.com/danielep71/K-SACCR/milestone/15): open; 7 closed / 4 open issues.
- [v1.3.5 - COREP Templates](https://github.com/danielep71/K-SACCR/milestone/16): closed; 24 closed / 0 open issues.
- v1.3.1 - Dashboard and reporting: historical snapshot recorded open; 0 closed / 0 open issues. Milestone URL no longer available as of 2026-11-11.
- [v1.3.6 - Limits and Dashboard](https://github.com/danielep71/K-SACCR/milestone/18): closed; 35 closed / 0 open issues.
- [v2.1.0 - Standalone Python Engine](https://github.com/danielep71/K-SACCR/milestone/21): open; 0 closed / 11 open issues.
- [v1.6.0 - Exposure Analytics](https://github.com/danielep71/K-SACCR/milestone/22): open; 0 closed / 7 open issues.
- [v1.3.7 - Example Workbook and Usability Fixes](https://github.com/danielep71/K-SACCR/milestone/23): closed; 11 closed / 0 open issues.

<a id="nmd"></a>
## 🧩 K-IRRBB NMDs

v0.3.0 - Decay model (in progress). v0.2.0, released on 2026-12-10 (tag v0.2.0), delivered the first workbook template, data import and Excel test harness, on the source layout, governance, CI and static checks of the v0.1.0 foundation. No release delivers pricing, econometric fitting, a production workbook or certified IRRBB outputs. - Decay model (draft, not validated, milestone v0.3.0): core, public facade IRRBB_Decay, harness cases and example, reviewed on the active release branch; built to MODEL_CONTRACTS.md and under review in #36. Its harness cases passed in Excel on the v0.2.0 candidate; that is not model validation. Rate and stable-amount models are not built. - Excel evidence: the one-command session passed all 13 stages in Windows Excel 64-bit on ad04106, the v0.2.0 release (2026-12-10) (docs/EXCEL_EVIDENCE.md), from the template and the build to the source round trip. - Application profile: an Excel workbook will be the end-user deliverable, assembled from reviewed exported VBA source. - Production calculations live in src/core/ without direct Excel object dependencies; at present the data import&#x27;s parsing, validation, summaries and fingerprint, and the draft decay calculations. - src/modules/ exposes the documented public facade (the data import and the draft decay model, listed in docs/PUBLIC_API.txt); src/workbook/ contains host glue only. - tests/ holds synthetic fixtures, expected results and the VBA regression harness; evidence from a real Excel run must be separately recorded. - No client data, confidential third-party material, vendor source code or customer-specific models are allowed in Git; the repository and its history are public.

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-IRRBB-NMDs/blob/cc3e96c108a9cb2e4e145905a5a38d0406d548d0/README.md) — content SHA-256 `a05a972525e5f104da591b5d8357c0d975876a554da532a3ca377f4e387de4cf`
- [docs/EXCEL_EVIDENCE.md](https://github.com/danielep71/K-IRRBB-NMDs/blob/cc3e96c108a9cb2e4e145905a5a38d0406d548d0/docs/EXCEL_EVIDENCE.md) — content SHA-256 `35a72d3090e37c27aaca43a465596c875c15318ad1feab8f5c85373a0959bf24`
- Published release: [v0.2.0](https://github.com/danielep71/K-IRRBB-NMDs/releases/tag/v0.2.0) (2026-12-10T18:29:49Z)

### 🏁 Milestones (tracking only)

- [v0.1.0 - Repository foundation](https://github.com/danielep71/K-IRRBB-NMDs/milestone/1): closed; 13 closed / 0 open issues.
- [v0.2.0 - Workbook, data and Excel tests](https://github.com/danielep71/K-IRRBB-NMDs/milestone/2): closed; 70 closed / 1 open issues.
- [v0.3.0 - Decay model](https://github.com/danielep71/K-IRRBB-NMDs/milestone/3): open; 0 closed / 2 open issues.
- [v0.4.0 - Interest-rate model](https://github.com/danielep71/K-IRRBB-NMDs/milestone/4): open; 0 closed / 1 open issues.
- [v0.5.0 - Stable-amount model](https://github.com/danielep71/K-IRRBB-NMDs/milestone/5): open; 0 closed / 1 open issues.
- [v0.6.0 - Integrated calibration and backtesting](https://github.com/danielep71/K-IRRBB-NMDs/milestone/6): open; 0 closed / 1 open issues.
- [v0.7.0 - Scenarios and regulatory overlays](https://github.com/danielep71/K-IRRBB-NMDs/milestone/7): open; 0 closed / 2 open issues.
- [v0.8.0 - User workflow and ALM export](https://github.com/danielep71/K-IRRBB-NMDs/milestone/8): open; 0 closed / 0 open issues.
- [v0.9.0 - Release candidate](https://github.com/danielep71/K-IRRBB-NMDs/milestone/9): open; 0 closed / 0 open issues.
- [v1.0.0 - First validated NMD application](https://github.com/danielep71/K-IRRBB-NMDs/milestone/10): open; 0 closed / 0 open issues.

<a id="frtb"></a>
## 🧩 K-FRTB-ASA

Version 0.5.0 is a prototype, tagged v0.5.0. It closes the v0.5.0 - Guided workbook workflow milestone with its exit condition reached (closeout, #600): the outputs say when they no longer match the workbook, the delivered settings can be restored, the portfolio data can be cleared, and the flow of a user is checked in desktop Excel. v0.4.0 closed the v0.4.0 - Complete calculation engine milestone (closeout, #586). It implements the standardized approach for market risk of the EU CRR3 in Excel VBA, with parameters checked against the CRR text (differences from Basel), and every output is reconciled with an independent Python reference. The first tagged version, v0.3.0, follows Basel MAR21-MAR23 (closeout, #448). v1.0 will certify the Excel/VBA workbook on the EU CRR3 profile, with securitizations included since #537 (#538, #539, #540) and the COREP reporting templates (#548) (scope). Desktop Excel runs are recorded on one host, from the first run on 323260b (evidence) to the unattended check tools\Check-FRTB-Excel.cmd (#274). The last recorded check is on 4baa23d, 43 of 43, the first with the flow of a user (#600) (evidence); the v0.5.0 closeout lists the checks of the milestone, and the tag records the full check of its own commit. The v0.5.0 release carries the production workbook built on the tagged commit and its user manual. No result is validated for regulatory use (validation).

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-FRTB-ASA/blob/034d119afcf11dd2bf682f1c0ad4f342208dbae3/README.md) — content SHA-256 `a54d6c39eedfbec5c403801c7cab784261ee9ed65e6a5de1d15f42b2f69f1e86`
- [docs/validation.md](https://github.com/danielep71/K-FRTB-ASA/blob/034d119afcf11dd2bf682f1c0ad4f342208dbae3/docs/validation.md) — content SHA-256 `2d71d1381425bcfe2b235dbd049fc74471d0bccf268c2ae230e5edf105c06bdd`
- Published release: [v0.5.0](https://github.com/danielep71/K-FRTB-ASA/releases/tag/v0.5.0) (2026-12-20T20:16:58Z)

### 🏁 Milestones (tracking only)

- [v0.1.0 - Repository foundation](https://github.com/danielep71/K-FRTB-ASA/milestone/1): closed; 10 closed / 0 open issues.
- [v0.2.0 - ASA prototype](https://github.com/danielep71/K-FRTB-ASA/milestone/2): closed; 96 closed / 0 open issues.
- [v0.3.0 - Regulatory baseline and certification scope](https://github.com/danielep71/K-FRTB-ASA/milestone/3): closed; 30 closed / 0 open issues.
- [v0.4.0 - Complete calculation engine](https://github.com/danielep71/K-FRTB-ASA/milestone/5): closed; 35 closed / 0 open issues.
- [v1.0.0 - First certified release](https://github.com/danielep71/K-FRTB-ASA/milestone/6): open; 0 closed / 0 open issues.
- [v0.5.0 - Guided workbook workflow](https://github.com/danielep71/K-FRTB-ASA/milestone/7): closed; 20 closed / 2 open issues.
- [v0.6.0 - Independent validation](https://github.com/danielep71/K-FRTB-ASA/milestone/8): open; 5 closed / 18 open issues.
- [v0.7.0 - Operational hardening](https://github.com/danielep71/K-FRTB-ASA/milestone/9): open; 1 closed / 3 open issues.
- [v0.9.0 - Release candidate and certification dossier](https://github.com/danielep71/K-FRTB-ASA/milestone/10): open; 0 closed / 0 open issues.
- [v0.8.0 - COREP reporting templates](https://github.com/danielep71/K-FRTB-ASA/milestone/11): open; 1 closed / 7 open issues.

<a id="ssa"></a>
## 🧩 K-FRTB-SSA

Version 0.3.0 is published, 0.4.0 is prepared and not yet published, and the workbook is a prototype. The 0.3.0 GitHub Release holds the source bundle and the production workbook. I have compiled and run it in Excel on one host, Excel 16.0 build 20527, 64-bit, on Windows 11: at commit 2a195ee, which the tested environments list with its evidence, and at f8168db, the commit of the release, which its certification records. Later commits of 0.4.0, in preparation, ran on the same host in builds 20527 and 20625. No other host has been run. The Basel rules are checked against the values MAR40 and the Basel Committee publish; the CRR regime is implemented but not validated, because I found no published worked example and no independent implementation to compare it with. Do not use a result for regulatory reporting, and do not read it as a statement of compliance with the Basel Framework or the CRR (what has been checked).

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-FRTB-SSA/blob/72ea43075b015147b246082a3eae15030f0f5242/README.md) — content SHA-256 `f297c8fe9a1327703009757fa46d44670b88acd8af85c641cd1a594dd6d9815e`
- [docs/methodology/VALIDATION_PLAN.md](https://github.com/danielep71/K-FRTB-SSA/blob/72ea43075b015147b246082a3eae15030f0f5242/docs/methodology/VALIDATION_PLAN.md) — content SHA-256 `f362569986fbd5c2a32fce7c835e9d306c7f537e7fda38bb013ada7b8e1e376f`
- Published release: [v0.4.0](https://github.com/danielep71/K-FRTB-SSA/releases/tag/v0.4.0) (2026-12-31T10:05:40Z)

### 🏁 Milestones (tracking only)

- [v0.1.0 - Initial setup](https://github.com/danielep71/K-FRTB-SSA/milestone/1): closed; 8 closed / 0 open issues.
- [v0.2.0 - Prototype setup](https://github.com/danielep71/K-FRTB-SSA/milestone/2): closed; 27 closed / 0 open issues.
- [v0.3.0 - CRR regime](https://github.com/danielep71/K-FRTB-SSA/milestone/3): closed; 38 closed / 0 open issues.
- [v0.4.0 - CRR commodities maturity ladder](https://github.com/danielep71/K-FRTB-SSA/milestone/4): closed; 24 closed / 0 open issues.
- [v1.0.0 - Stable release](https://github.com/danielep71/K-FRTB-SSA/milestone/5): open; 0 closed / 0 open issues.
- [v0.5.0 - Workbook interface](https://github.com/danielep71/K-FRTB-SSA/milestone/6): open; 6 closed / 3 open issues.

<a id="prepayment"></a>
## 🧩 K-IRRBB Prepayment Models

Current status: prototype development. Repository setup (v0.1.0) closed on 2026-10-21 and prototype setup (v0.2.0) on 2026-12-11; workbook and GUI (v0.3.0) is open. Committed source includes workbook build/export tooling and a one-step Excel evidence runner, SMM/CPR conversions, a VBA importer with its facade and workbook adapter, WB_ClearOutputs, a 17-case VBA harness and a facade example. Every registered case has an independent Python reference that runs offline. The VBA compiles and passes its harness on Windows Excel 64-bit (latest Excel evidence: record of 78bd8aa); calibration, projections, EVE and gap calculations are not yet implemented in VBA. No workbook or validated model output has been released.

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-IRRBB-Prepayment_Models/blob/b37b74d998aa5b9ab1c762d14e63939af8e35cb3/README.md) — content SHA-256 `4391f933d8d055daee682067bc2f7096bb73161a9e3e81046992fa3d81d28a19`
- [docs/Milestones/v0.1.0.md](https://github.com/danielep71/K-IRRBB-Prepayment_Models/blob/b37b74d998aa5b9ab1c762d14e63939af8e35cb3/docs/Milestones/v0.1.0.md) — content SHA-256 `0b459ecb6ea11faf76f692d2ac3ed01e11219ab892cee1d30b7c714621eae9de`
- No published stable release (drafts and prereleases excluded).

### 🏁 Milestones (tracking only)

- [v0.1.0 - Repo setup](https://github.com/danielep71/K-IRRBB-Prepayment_Models/milestone/1): closed; 17 closed / 0 open issues.
- [v0.2.0 - Prototype setup](https://github.com/danielep71/K-IRRBB-Prepayment_Models/milestone/2): closed; 59 closed / 0 open issues.
- [v0.3.0 - Workbook and GUI](https://github.com/danielep71/K-IRRBB-Prepayment_Models/milestone/3): open; 0 closed / 7 open issues.

<a id="sfts"></a>
## 🧩 K-SFTs

Status: working prototype, not a validated method. The repository holds a prototype that calculates E\*, RWA and own funds of SFT netting sets (PROTOTYPE.md). It runs in Excel and reproduces an independent reference, but it is not the methodology of record and departs from recorded decisions. Nothing here should be used to compute regulatory exposure. The regulatory basis is chosen: the EU CRR controls, with the Basel Framework as the methodological reference; products, collateral and outputs are still open decisions.

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-SFTs/blob/556498479dc56466c8c35dcbbd74e691bb232982/README.md) — content SHA-256 `4d8a61681f6b6f9e5525a18d1b88cc0efb6869abe43f6ce333266503e4ad11ac`
- [docs/methodology/README.md](https://github.com/danielep71/K-SFTs/blob/556498479dc56466c8c35dcbbd74e691bb232982/docs/methodology/README.md) — content SHA-256 `c47ba82a64cf68b8ddc353a70dda165e20b0170bd26ea75a190a3b34bb4bcdd7`
- Published release: [v0.2.0](https://github.com/danielep71/K-SFTs/releases/tag/v0.2.0) (2026-10-30T15:40:16Z)

### 🏁 Milestones (tracking only)

- [v0.1.0 - Repo setup](https://github.com/danielep71/K-SFTs/milestone/1): closed; 32 closed / 0 open issues.
- [v0.2.0 - Prototype setup](https://github.com/danielep71/K-SFTs/milestone/2): closed; 29 closed / 0 open issues.
- v0.2.1: historical snapshot recorded open; 0 closed / 1 open issues. Milestone URL no longer available as of 2026-10-29.
- [v0.3.0 - Methodology and numerical assurance](https://github.com/danielep71/K-SFTs/milestone/4): closed; 43 closed / 0 open issues.
- [v1.0.0 - First supported release](https://github.com/danielep71/K-SFTs/milestone/5): open; 3 closed / 17 open issues.

<a id="cva"></a>
## 🧩 K-CVA

Unvalidated prototype. The repository holds a BA-CVA prototype, ported as delivered, and the tooling that builds and synchronises its workbook. No calculation, parameter or method is numerically or regulatorily validated, and no workbook is released. Nothing here should be used to compute capital. Repository CI checks infrastructure; it does not establish numerical correctness or regulatory compliance.

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-CVA/blob/1f2112511881e4cb063a7c2724ba5998db8296c0/README.md) — content SHA-256 `720639062156d940e4e9b6311f3747a41a21842a61586e68a6fe81b2a3f97638`
- [docs/methodology/README.md](https://github.com/danielep71/K-CVA/blob/1f2112511881e4cb063a7c2724ba5998db8296c0/docs/methodology/README.md) — content SHA-256 `e30d17b94fb1f1ee52bc601b726eb8acc78a682e17a34d527126749735f7fba9`
- No published stable release (drafts and prereleases excluded).

### 🏁 Milestones (tracking only)

- [v0.1.0 - Repo setup](https://github.com/danielep71/K-CVA/milestone/1): closed; 43 closed / 0 open issues.
- [v0.2.0 - Prototype setup](https://github.com/danielep71/K-CVA/milestone/2): closed; 14 closed / 0 open issues.
- [v0.3.0 - Workbook alignment](https://github.com/danielep71/K-CVA/milestone/3): open; 1 closed / 16 open issues.

<a id="lcr"></a>
## 🧩 K-LCR

Prototype. A prototype workbook of the EU profile is in the repository: it calculates an LCR, and nothing validates it. There is no validated workbook. On 2026-12-11 the VBA was imported, compiled and its test harness run on one Windows desktop Excel 64-bit build (#15); no other host is tested. This project is intended for reference and independent validation, not operational reporting or production use.

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-LCR/blob/ef9cea3c309cc40b4194468e9752e66a33b4d070/README.md) — content SHA-256 `edf4eeddb860e793a275b646887c5844cb5821f23db64fbb9b2ae671621268ec`
- [docs/DECISIONS.md](https://github.com/danielep71/K-LCR/blob/ef9cea3c309cc40b4194468e9752e66a33b4d070/docs/DECISIONS.md) — content SHA-256 `2a4ecd831f24ef0a8d4a3c8dfe8e2f2c962b5903ffd63058c9cafd92f1f9ed0a`
- Published release: [v0.2.0](https://github.com/danielep71/K-LCR/releases/tag/v0.2.0) (2026-12-27T21:34:23Z)

### 🏁 Milestones (tracking only)

- [v0.1.0 - Repo setup](https://github.com/danielep71/K-LCR/milestone/1): closed; 59 closed / 0 open issues.
- [v0.2.0 - Prototype setup](https://github.com/danielep71/K-LCR/milestone/2): closed; 36 closed / 0 open issues.
- [v0.3.0 - Architecture and regulatory alignment](https://github.com/danielep71/K-LCR/milestone/3): open; 1 closed / 16 open issues.
- [v0.4.0 - EU LCR calculation engine](https://github.com/danielep71/K-LCR/milestone/4): open; 0 closed / 16 open issues.
- [v0.5.0 - Guided Excel workbook](https://github.com/danielep71/K-LCR/milestone/5): open; 0 closed / 12 open issues.
- [v0.6.0 - Independent validation and benchmarks](https://github.com/danielep71/K-LCR/milestone/6): open; 0 closed / 12 open issues.
- [v0.7.0 - Basel profile and regulatory comparison](https://github.com/danielep71/K-LCR/milestone/7): open; 0 closed / 10 open issues.
- [v0.8.0 - Bank reconciliation and COREP](https://github.com/danielep71/K-LCR/milestone/8): open; 0 closed / 14 open issues.
- [v0.9.0 - Analytics and release candidate](https://github.com/danielep71/K-LCR/milestone/9): open; 0 closed / 12 open issues.
- [v1.0.0 - First release](https://github.com/danielep71/K-LCR/milestone/10): open; 0 closed / 10 open issues.

<a id="nsfr"></a>
## 🧩 K-NSFR

Prototype setup (v0.2.0). No admitted NSFR calculation engine or validated regulatory profile exists yet: the workbook template is a macro-free layout without factors or data, and the benchmark prototype is stored but not admitted; its VBA modules are in src/ (#137), with a draft parameter set and no Excel evidence of their calculation. Do not use this baseline for regulatory reporting, production decisions or a claim of compliance.

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-NSFR/blob/4a10a4ba132b2cf8b1ae8a57e0b97d7618c8f4e1/README.md) — content SHA-256 `72f06b7bf0eb950461529bbc90397cc2294d5a1387e233a3e8f81fd88f1b3a48`
- [docs/DECISIONS.md](https://github.com/danielep71/K-NSFR/blob/4a10a4ba132b2cf8b1ae8a57e0b97d7618c8f4e1/docs/DECISIONS.md) — content SHA-256 `07738f697af5b70295bbe84308778e5465005b266d721ef1b732549a891a3e62`
- No published stable release (drafts and prereleases excluded).

### 🏁 Milestones (tracking only)

- [v0.1.0 - Repo setup](https://github.com/danielep71/K-NSFR/milestone/1): closed; 63 closed / 0 open issues.
- [v0.2.0 - Prototype setup](https://github.com/danielep71/K-NSFR/milestone/2): open; 32 closed / 0 open issues.
