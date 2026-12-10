# 📊 Portfolio status evidence

[![portfolio refresh](https://img.shields.io/github/actions/workflow/status/danielep71/K-Risk-Engines/portfolio-refresh.yml?branch=main&style=flat-square&label=portfolio%20refresh)](https://github.com/danielep71/K-Risk-Engines/actions/workflows/portfolio-refresh.yml)

Proposed automatically from public project sources; reviewed on merge. Release availability and milestone progress do not establish model validity. This is a snapshot, not a live dashboard; follow the pinned source links for the captured revision and the project repository for newer evidence. Status paragraphs quote the source project: paths, issue numbers and references to “this repository” belong to that engine, not K-Risk-Engines. Presentation changes belong in the portfolio-refresh renderer; do not edit generated quotations or counts by hand.

<a id="saccr"></a>
## 🧩 K-SACCR

Version 1.3.5 is the current release: the 1.3.5 GitHub Release carries the workbook and the user manual. The engine implements EU CRR and Basel CRE52. Basel rules are validated by the published CRE99 examples. The CRR rules that two sources exercise are validated: a bank&#x27;s production SA-CCR engine on a real portfolio (#667) and an independent implementation, the R package SACCR (#100). The other CRR rules are tested against illustrative values, not validated: see Validation and the methodology.

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-SACCR/blob/3abd5d56e60cc52affb8e51f29372b2b68dac4f6/README.md) — content SHA-256 `30b4e98589c83a8eb00addfab7618b3dcd6d534c9b98e5c506ffa8cdf1a662d1`
- [docs/methodology/README.md](https://github.com/danielep71/K-SACCR/blob/3abd5d56e60cc52affb8e51f29372b2b68dac4f6/docs/methodology/README.md) — content SHA-256 `bef928412c3a58c1da0f6e15e881dde350ec4c5e9b66b8b1577b0e6d721c4c65`
- Published release: [v1.3.5](https://github.com/danielep71/K-SACCR/releases/tag/v1.3.5) (2026-12-08T18:11:20Z)

### 🏁 Milestones (tracking only)

- [v0.0.1 - Repo setup](https://github.com/danielep71/K-SACCR/milestone/1): closed; 12 closed / 0 open issues.
- [v1.0.0 - First Supported Excel Release](https://github.com/danielep71/K-SACCR/milestone/2): closed; 51 closed / 0 open issues.
- [v1.1.0 - CSV Import, Staging and Workbook Protection](https://github.com/danielep71/K-SACCR/milestone/3): closed; 32 closed / 0 open issues.
- [v1.2.0 - Excel Ribbon Interface](https://github.com/danielep71/K-SACCR/milestone/4): closed; 14 closed / 0 open issues.
- [v1.3.0 - Diagnostics and Independent Validation](https://github.com/danielep71/K-SACCR/milestone/5): closed; 59 closed / 0 open issues.
- [v1.4.0 - Advanced Products and FX Provenance](https://github.com/danielep71/K-SACCR/milestone/6): open; 0 closed / 3 open issues.
- [v1.5.0 - Simplified SA-CCR](https://github.com/danielep71/K-SACCR/milestone/7): open; 0 closed / 3 open issues.
- [v1.6.0 - Original Exposure Method](https://github.com/danielep71/K-SACCR/milestone/8): open; 0 closed / 2 open issues.
- v1.8.0 - Securities Financing Transactions: historical snapshot recorded open; 0 closed / 1 open issues. Milestone URL no longer available as of 2026-10-27.
- v1.9.0 - Regulatory CVA Risk: historical snapshot recorded open; 0 closed / 1 open issues. Milestone URL no longer available as of 2026-10-27.
- v1.10.0 - Risk-Weighted Assets and Capital: historical snapshot recorded open; 0 closed / 2 open issues. Milestone URL no longer available as of 2026-10-27.
- [v1.0.1 - Post release hardening](https://github.com/danielep71/K-SACCR/milestone/13): closed; 9 closed / 0 open issues.
- [v1.0.2 - Clearing Coverage and CCP Completeness](https://github.com/danielep71/K-SACCR/milestone/14): closed; 10 closed / 0 open issues.
- [v2.0.0 - Python Desktop Application](https://github.com/danielep71/K-SACCR/milestone/15): open; 2 closed / 7 open issues.
- [v1.3.5 - COREP Templates](https://github.com/danielep71/K-SACCR/milestone/16): closed; 24 closed / 0 open issues.
- v1.3.1 - Dashboard and reporting: historical snapshot recorded open; 0 closed / 0 open issues. Milestone URL no longer available as of 2026-11-11.
- [v1.3.6 - Limits and Dashboard](https://github.com/danielep71/K-SACCR/milestone/18): open; 0 closed / 10 open issues.
- [v2.1.0 - Standalone Python Engine](https://github.com/danielep71/K-SACCR/milestone/21): open; 0 closed / 11 open issues.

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
## 🧩 K-FRTB-SA

Version 0.2.0 is a prototype of the v0.2.0 — ASA prototype milestone (issue #20). It implements the Basel standardized approach (MAR21-MAR23) in Excel VBA with parameters checked against the BIS text, and every output is reconciled with an independent Python reference. Five desktop Excel sessions are recorded, on one host: a run on 323260b (evidence) and the unattended check tools\Check-FRTB-Excel.cmd (#274) on 1badef1, 21 of 21 PASS (evidence), and on 308cbc6, 24 of 24 PASS with the formatting review of every sheet (#206) (evidence), and on 27eb55a, 25 of 25 PASS with the data validation of the input and parameter sheets (#348, evidence), and on a7fa207, 27 of 27 PASS with the start sheet, the navigation bar and the protection of the sheets (#347, #349, evidence), and on 15bcf82, 27 of 28 PASS with the dark navigation bar and the catalogue of the 52 regression items; the failed check found that Reset parameters removed the duplicate-key rule (#350, fixed in #368, evidence), and on 6777292, 28 of 28 PASS after every VBA module was reformatted in the house style and the launchers were added (#374, #386, evidence), and on 6b10581, 33 of 33 PASS with the ribbon stage, the realigned sheet frame and the sheets protected for the interface only (#353, #398-#405, evidence), and on 425b49a, 35 of 35 PASS with the header notes, the codes of the findings and the ribbon tab in every build (#346, #411-#415, evidence), and on bc73dd9, 35 of 35 PASS with the faster notes and bars, the build that makes a new workbook from the template and the synchronization that refuses a workbook open elsewhere (#425, #427, #428, evidence). The long-term platform decision is open (scope), and no result is validated for regulatory use (validation).

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-FRTB-ASA/blob/bf3b1b11dc82149a78475e0c05c086897e71ca14/README.md) — content SHA-256 `ec02d48e369fdcfc6a885eade340d3c6934648d38c021d31017e6822c08f3dc4`
- [docs/validation.md](https://github.com/danielep71/K-FRTB-ASA/blob/bf3b1b11dc82149a78475e0c05c086897e71ca14/docs/validation.md) — content SHA-256 `610d90bb86876bd1528bfdfed378e820b201d4118a2fd1c0249cecf14da33faf`
- No published stable release (drafts and prereleases excluded).

### 🏁 Milestones (tracking only)

- [v0.1.0 — Repo setup](https://github.com/danielep71/K-FRTB-ASA/milestone/1): closed; 10 closed / 0 open issues.
- [v0.2.0 — ASA prototype](https://github.com/danielep71/K-FRTB-ASA/milestone/2): closed; 96 closed / 0 open issues.
- [v0.3.0 — Regulatory baseline and certification scope](https://github.com/danielep71/K-FRTB-ASA/milestone/3): open; 28 closed / 0 open issues.

<a id="ssa"></a>
## 🧩 K-FRTB-SSA

Version 0.3.0 is prepared but not published, and the workbook is a prototype. Its tag and GitHub Release do not exist yet. I have compiled and run it in Excel on one host, Excel 16.0 build 20527, 64-bit, on Windows 11, at commit 2a195ee; the tested environments list it with its evidence. No release has been certified in Excel yet. The Basel rules are checked against the values MAR40 and the Basel Committee publish; the CRR regime is implemented but not validated, because I found no published worked example and no independent implementation to compare it with. Do not use a result for regulatory reporting, and do not read it as a statement of compliance with the Basel Framework or the CRR (what has been checked).

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-FRTB-SSA/blob/f8168db914c1537c2173352cde8e8ec2f4ab5a4d/README.md) — content SHA-256 `99d6e9e59bcc4b280160aabc8edd82ba6c96992720cbb17d48d753a9efcb300d`
- [docs/methodology/VALIDATION_PLAN.md](https://github.com/danielep71/K-FRTB-SSA/blob/f8168db914c1537c2173352cde8e8ec2f4ab5a4d/docs/methodology/VALIDATION_PLAN.md) — content SHA-256 `5031944a2cf14fd10e2213d4ef23b75938d08e8dec776549db77f3ff5124f03b`
- No published stable release (drafts and prereleases excluded).

### 🏁 Milestones (tracking only)

- [v0.1.0 - Initial setup](https://github.com/danielep71/K-FRTB-SSA/milestone/1): closed; 8 closed / 0 open issues.
- [v0.2.0 - Prototype setup](https://github.com/danielep71/K-FRTB-SSA/milestone/2): closed; 27 closed / 0 open issues.
- [v0.3.0 - CRR regime](https://github.com/danielep71/K-FRTB-SSA/milestone/3): open; 38 closed / 0 open issues.
- [v0.4.0 - TBD](https://github.com/danielep71/K-FRTB-SSA/milestone/4): open; 0 closed / 3 open issues.

<a id="prepayment"></a>
## 🧩 K-IRRBB Prepayment Models

Current status: prototype development. Repository setup (v0.1.0) closed on 2026-10-21; prototype setup (v0.2.0) is open. Committed source includes workbook build/export tooling, SMM/CPR conversions, a VBA importer with its facade and workbook adapter, and a 16-case VBA harness. All twelve DATA cases have independent Python references that run offline. No Windows Excel build, compilation or execution is established; calibration, projections, EVE and gap calculations remain unimplemented. No workbook or validated model output has been released.

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-IRRBB-Prepayment_Models/blob/efffd119102c4a282b690052022f1365d291f5a8/README.md) — content SHA-256 `61e66f846a4fd34634752ce3fa031379387d2b57b9fda957c4f78a0dbc5cc5c7`
- [docs/Milestones/v0.1.0.md](https://github.com/danielep71/K-IRRBB-Prepayment_Models/blob/efffd119102c4a282b690052022f1365d291f5a8/docs/Milestones/v0.1.0.md) — content SHA-256 `0b459ecb6ea11faf76f692d2ac3ed01e11219ab892cee1d30b7c714621eae9de`
- No published stable release (drafts and prereleases excluded).

### 🏁 Milestones (tracking only)

- [v0.1.0 - Repo setup](https://github.com/danielep71/K-IRRBB-Prepayment_Models/milestone/1): closed; 17 closed / 0 open issues.
- [v0.2.0 - Prototype setup](https://github.com/danielep71/K-IRRBB-Prepayment_Models/milestone/2): open; 29 closed / 7 open issues.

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

Repository setup only. There is no calculation engine, public API, workbook or validated method yet. Nothing here should be used to compute capital. Repository CI checks infrastructure; it does not establish numerical correctness or regulatory compliance.

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-CVA/blob/92d0e983357fe7a5696050ed7fec4dbe4ff91072/README.md) — content SHA-256 `d9c227b8c7ef1f04cf5cf62ab0a7e2c8095ca46a48529ba60664d4d11876dd21`
- [docs/methodology/README.md](https://github.com/danielep71/K-CVA/blob/92d0e983357fe7a5696050ed7fec4dbe4ff91072/docs/methodology/README.md) — content SHA-256 `edb95552337b7ac614297b25ac4cf2a3597fb6e30dce700adf8afb7a69830cb7`
- No published stable release (drafts and prereleases excluded).

### 🏁 Milestones (tracking only)

- [v0.1.0 - Repo setup](https://github.com/danielep71/K-CVA/milestone/1): closed; 43 closed / 0 open issues.
- [v0.2.0 - Prototype setup](https://github.com/danielep71/K-CVA/milestone/2): open; 0 closed / 6 open issues.

<a id="lcr"></a>
## 🧩 K-LCR

Prototype. A prototype workbook of the EU profile is in the repository: it calculates an LCR, and nothing validates it. There is no validated workbook, Excel import/compile run or supported host claim yet. Windows desktop Excel 64-bit is an engineering target, not a tested configuration. This project is intended for reference and independent validation, not operational reporting or production use.

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-LCR/blob/7d01f8889499f2f47d8264877c9c222b5646d479/README.md) — content SHA-256 `9e9c634c1ad21da78e60e0d6a250f17fd0f3b0e5336cdae8c16ad874d9cdf99e`
- [docs/DECISIONS.md](https://github.com/danielep71/K-LCR/blob/7d01f8889499f2f47d8264877c9c222b5646d479/docs/DECISIONS.md) — content SHA-256 `935d42456d4d2d9da0e10ca699d31bf0b8b1e6b732244e2c20148839decdad21`
- No published stable release (drafts and prereleases excluded).

### 🏁 Milestones (tracking only)

- [v0.1.0 - Repo setup](https://github.com/danielep71/K-LCR/milestone/1): open; 59 closed / 0 open issues.
- [v0.2.0 - Prototype setup](https://github.com/danielep71/K-LCR/milestone/2): open; 17 closed / 3 open issues.

<a id="nsfr"></a>
## 🧩 K-NSFR

Repository setup (v0.1.0). No admitted NSFR calculation engine, workbook or validated regulatory profile exists yet; the benchmark prototype is stored but not admitted. Do not use this baseline for regulatory reporting, production decisions or a claim of compliance.

### 🔗 Sources

- [README.md](https://github.com/danielep71/K-NSFR/blob/3dca8965cce5ee3e03baf74fbf53d6ba0bd3fd26/README.md) — content SHA-256 `f57100299c5a21fac61eb00388d13376e5f6d0b9db667780452998ba91e83d59`
- [docs/DECISIONS.md](https://github.com/danielep71/K-NSFR/blob/3dca8965cce5ee3e03baf74fbf53d6ba0bd3fd26/docs/DECISIONS.md) — content SHA-256 `2d95280283349169157a7440eb80e2ec5f5147018b20d98acb6e834f5ab02c38`
- No published stable release (drafts and prereleases excluded).

### 🏁 Milestones (tracking only)

- [v0.1.0 - Repo setup](https://github.com/danielep71/K-NSFR/milestone/1): closed; 63 closed / 0 open issues.
- [v0.2.0 - Prototype Setup](https://github.com/danielep71/K-NSFR/milestone/2): open; 4 closed / 8 open issues.
