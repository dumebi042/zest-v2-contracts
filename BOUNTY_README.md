# Zest Protocol V2

## Program Overview

Zest Protocol is a Bitcoin lending protocol. Zest Protocol operates on-chain and is open-source. The protocol strives to create a vibrant borrowing and lending ecosystem around BTC the asset.

Zest v2 introduces efficiency groups for granular risk pricing per asset combination, a hub-spoke architecture with market.clar as the central orchestrator, and collateral flexibility letting users choose between isolated (non-rehypothecated) or yield-bearing (rehypothecated) collateral based on their risk preferences.

For more information about Zest Protocol, please visit [zestprotocol.com](https://www.zestprotocol.com/?utm_source=immunefi).  
Zest Protocol provides rewards in USDC/T on Ethereum, denominated in USD. For more details about the payment process, please view the Rewards by Threat Level section further below.

### Immunefi vault program

Funds available  
$149.97  
30d Avg. Funds availability  
$149.97  
Assets in vault

* 150.00 USDC

Public vault address  
0x5EC3a720A54D892025e0f3f52ad9530418Db4DA1

### Rewards

Zest Protocol V2 provides rewards in USDC on Ethereum, denominated in USD.

### Rewards by Threat Level

Smart Contract  
Critical  
Max: $100,000Min: $20,000  
Primacy of Impact  
High  
Max: $20,000Min: $1,000  
Primacy of Impact  
Critical Reward Calculation

## Mainnet assets:

Reward amount is 10% of the funds directly affected up to a maximum of:  
$100,000  
Minimum reward to discourage security researchers from withholding a bug report:  
$20,000  
Rewards Body  
Rewards are distributed according to the impact of the vulnerability based on the [Immunefi Vulnerability Severity Classification System V2.3.](https://immunefi.com/immunefi-vulnerability-severity-classification-system-v2-3/)

## Repeatable Attack Limitations

If the smart contract where the vulnerability exists can be upgraded or paused, only the initial attack will be considered for a reward  
The amount of funds at risk will be calculated with the impact of the first attack being at 100% and then a reduction of 25% from the amount of the first attack for every \[720 blocks\] the attack needs for subsequent attacks from the first attack, rounded down

## Reward Calculation for High Level Reports

High impacts concerning theft/permanent freezing of unclaimed yield/royalties are rewarded within a range of USD 1 000 to USD 20 000 with the reward calculated based on 100% of the funds at risk, though capped at the maximum high reward.  
In the event of temporary freezing, the reward doubles from the full frozen value for every additional 24h that the funds are temporarily frozen, up until a max cap of the high reward  
 [View impacts in scope](https://immunefi.com/bug-bounty/zest-protocol-v2/scope/#impacts)

## Primacy of Impact vs Primacy of Rules

Zest Protocol V2 adheres to the Primacy of Impact for the following impacts:

* Smart Contract \- High  
* Smart Contract \- Critical

**Primacy of Impact** means that the impact is prioritized rather than a specific asset. This encourages security researchers to report on all bugs with an in-scope impact, even if the affected assets are not in scope.  
For more information, please see [Best Practices: Primacy of Impact](https://immunefisupport.zendesk.com/hc/en-us/articles/12340245635089-Best-Practices-Primacy-of-Impact?utm_source=immunefi)  
When submitting a report on Immunefi’s dashboard, the security researcher should select the Primacy of Impact asset placeholder. If the team behind this project has multiple programs, those other programs are not covered under Primacy of Impact for this program. Instead, check if those other projects have a bug bounty program on Immunefi.  
If the project has any testnet and/or mock files, those will not be covered under Primacy of Impact.

## Responsible Publication

Zest Protocol V2 adheres to Category 3: Approval Required. This Policy determines what information researchers are allowed to make public from their submitted bug reports. For more information about the category selected, please refer to our Responsible Publication page.

## [Scope](https://immunefi.com/bug-bounty/zest-protocol-v2/scope/#top)

[Resources](https://immunefi.com/bug-bounty/zest-protocol-v2/resources/#top)

### Assets in Scope

|  | Name |  |
| :---- | :---- | :---- |
| [https://explorer.h...rket?chain=mainnet](https://explorer.hiro.so/txid/SP1A27KFY4XERQCCRCARCYD1CC5N7M6688BSYADJ7.v0-4-market?chain=mainnet&utm_source=immunefi) | v0-4-market | 26 February 2026 |
| Primacy Of Impact |  | 6 February 2026 |
| [https://explorer.h...sets?chain=mainnet](https://explorer.hiro.so/txid/SP1A27KFY4XERQCCRCARCYD1CC5N7M6688BSYADJ7.v0-assets?chain=mainnet&utm_source=immunefi) | v0-assets | 28 January 2026 |
| [https://explorer.h...roup?chain=mainnet](https://explorer.hiro.so/txid/SP1A27KFY4XERQCCRCARCYD1CC5N7M6688BSYADJ7.v0-egroup?chain=mainnet&utm_source=immunefi) | v0-egroup | 28 January 2026 |
| [https://explorer.hi...-sbtc?chain=mainnet](https://explorer.hiro.so/txid/SP1A27KFY4XERQCCRCARCYD1CC5N7M6688BSYADJ7.v0-vault-sbtc?chain=mainnet&utm_source=immunefi) | v0-vault-sbtc | 28 January 2026 |
| [https://explorer.hi...vault?chain=mainnet](https://explorer.hiro.so/txid/SP1A27KFY4XERQCCRCARCYD1CC5N7M6688BSYADJ7.v0-market-vault?chain=mainnet&utm_source=immunefi) | v0-market-vault | 28 January 2026 |
| [https://explorer.hi...ststx?chain=mainnet](https://explorer.hiro.so/txid/SP1A27KFY4XERQCCRCARCYD1CC5N7M6688BSYADJ7.v0-vault-ststx?chain=mainnet&utm_source=immunefi) | v0-vault-ststx | 28 January 2026 |
| [https://explorer.hi...-usdc?chain=mainnet](https://explorer.hiro.so/txid/SP1A27KFY4XERQCCRCARCYD1CC5N7M6688BSYADJ7.v0-vault-usdc?chain=mainnet&utm_source=immunefi) | v0-vault-usdc | 28 January 2026 |
| [https://explorer.hi...t-stx?chain=mainnet](https://explorer.hiro.so/txid/SP1A27KFY4XERQCCRCARCYD1CC5N7M6688BSYADJ7.v0-vault-stx?chain=mainnet&utm_source=immunefi) | v0-vault-stx | 28 January 2026 |
| [https://explorer.hi...txbtc?chain=mainnet](https://explorer.hiro.so/txid/SP1A27KFY4XERQCCRCARCYD1CC5N7M6688BSYADJ7.v0-vault-ststxbtc?chain=mainnet&utm_source=immunefi) | v0-vault-ststxbtc | 28 January 2026 |
| [https://explorer.h...usdh?chain=mainnet](https://explorer.hiro.so/txid/SP1A27KFY4XERQCCRCARCYD1CC5N7M6688BSYADJ7.v0-vault-usdh?chain=mainnet&utm_source=immunefi) | v0-vault-usdh | 28 January 2026 |
| [https://explorer.hi...21fed?chain=mainnet](https://explorer.hiro.so/txid/0x8b54f4d0d5b4fcbf8f881f6a33744b4c51a73851143b51aba26f6509ffd21fed?chain=mainnet&utm_source=immunefi) | dao-treasury | 16 January 2026 |
| [https://explorer.hi...f14ca?chain=mainnet](https://explorer.hiro.so/txid/0xcb9f16912e5045c61ad2cdada636a244b9c021deb21d9c742547db5a71af14ca?chain=mainnet&utm_source=immunefi) | dao-multisig | 16 January 2026 |
| [https://explorer.hi...89645?chain=mainnet](https://explorer.hiro.so/txid/0xaa6dc8f25dee3cda1bf2fca6c7b65a8c230f9e2dae2f0c6d4f377b19e1189645?chain=mainnet&utm_source=immunefi) | vault-traits | 16 January 2026 |
| [https://explorer.h...aits?chain=mainnet](https://explorer.hiro.so/txid/SP3YCQZYWQR0CA6TT35301B28DV9D926VBZBBJWR7.dao-traits?chain=mainnet&utm_source=immunefi) | dao-traits | 16 January 2026 |
| [https://explorer.hi...bdb19?chain=mainnet](https://explorer.hiro.so/txid/0x110c04dab690e12be239ebd41df6b8a4e71a55782c2c592cbb3350c31e1bdb19?chain=mainnet&utm_source=immunefi) | dao-executor | 16 January 2026 |
| [https://explorer.hi...b2e31?chain=mainnet](https://explorer.hiro.so/txid/0x12f3fa6b08d34737610d43a3a1d6b5662a89076f04224c0691ad151f4d8b2e31?chain=mainnet&utm_source=immunefi) | market-trait | 16 January 2026 |

### Impacts in Scope

| Critical | Direct theft of any user funds, whether at-rest or in-motion, other than unclaimed yield |
| :---- | :---- |
| Critical | Permanent freezing of funds |
| Critical | Protocol insolvency |
| High | Theft of unclaimed yield |
| High | Theft of unclaimed royalties |
| High | Permanent freezing of unclaimed yield |
| High | Permanent freezing of unclaimed royalties |
| High | Temporary freezing of funds |

### Out of scope

**Program's Out of Scope information**  
• Any logic related to flashloans.  
• Liquidation of disabled collateral or other protocol safety design decisions  
• Any "bug" raised that requires an attack vector of DAO compromise, or "accidental" update called to registry by the DAO is out of scope.  
• Full control of the asset and egroup registry by the DAO is intended design.  
• Invariants that require full knowledge of market and all position state are checked by the DAO off-chain before any egroup updates are approved.

### Default Out of Scope and rules

**Smart Contract specific**

* Incorrect data supplied by third party oracles  
  * Not to exclude oracle manipulation/flash loan attacks  
* Impacts requiring basic economic and governance attacks (e.g. 51% attack)  
* Lack of liquidity impacts  
* Impacts from Sybil attacks  
* Impacts involving centralization risks

**All categories**

* Impacts requiring attacks that the reporter has already exploited themselves, leading to damage  
* Impacts caused by attacks requiring access to leaked keys/credentials  
* Impacts caused by attacks requiring access to privileged addresses (including, but not limited to: governance and strategist contracts) without additional modifications to the privileges attributed  
* Impacts relying on attacks involving the depegging of an external stablecoin where the attacker does not directly cause the depegging due to a bug in code  
* Mentions of secrets, access tokens, API keys, private keys, etc. in Github will be considered out of scope without proof that they are in-use in production  
* Best practice recommendations  
* Feature requests  
* Impacts on test files and configuration files unless stated otherwise in the bug bounty program  
* Impacts requiring phishing or other social engineering attacks against project's employees and/or customers

## Audits

| Auditor | Link |  |
| :---- | :---- | :---- |
| Clarity Alliance | [https://clarity-alliance.github.io/audits/Clarity%20Alliance%20-%20Zest%20Protocol%20v2.pdf](https://clarity-alliance.github.io/audits/Clarity%20Alliance%20-%20Zest%20Protocol%20v2.pdf?utm_source=immunefi) | 22 October 2025 |
| Clarity Alliance | [https://clarity-alliance.github.io/audits/Clarity%20Alliance%20-%20Zest%20Protocol%20v2%20Upgrade.pdf](https://clarity-alliance.github.io/audits/Clarity%20Alliance%20-%20Zest%20Protocol%20v2%20Upgrade.pdf?utm_source=immunefi) | 2 December 2025 |
| Greybeard Security | [https://drive.google.com/file/d/1ttWULriHM4yZZ\_Y3kMJiSnrFaYee-IMi/view?usp=drive\_link](https://drive.google.com/file/d/1ttWULriHM4yZZ_Y3kMJiSnrFaYee-IMi/view?usp=drive_link&utm_source=immunefi) | 3 December 2025 |
| Clarity Alliance | [https://clarity-alliance.github.io/audits/Clarity%20Alliance%20-%20Zest%20Protocol%20v2%20Upgrade%20V2.pdf](https://clarity-alliance.github.io/audits/Clarity%20Alliance%20-%20Zest%20Protocol%20v2%20Upgrade%20V2.pdf?utm_source=immunefi) | 19 December 2025 |

### KYC not required

No KYC information is required for payout processing.

### Proof of Concept

Proof of concept is always required for all severities.

### Responsible Publication

Category 3: Approval Required

### Prohibited Activities

Default prohibited activities

* Any testing on mainnet or public testnet deployed code; all testing should be done on local-forks of either public testnet or mainnet  
* Any testing with pricing oracles or third-party smart contracts  
* Attempting phishing or other social engineering attacks against our employees and/or customers  
* Any testing with third-party systems and applications (e.g. browser extensions) as well as websites (e.g. SSO providers, advertising networks)  
* Any denial of service attacks that are executed against project assets  
* Automated testing of services that generates significant amounts of traffic  
* Public disclosure of an unpatched vulnerability in an embargoed bounty  
* [Any other actions prohibited by the Immunefi Rules](https://immunefi.com/rules/)

### Feasibility Limitations

The project may be receiving reports that are valid (the bug and attack vector are real) and cite assets and impacts that are in scope, but there may be obstacles or barriers to executing the attack in the real world. In other words, there is a question about how feasible the attack really is. Conversely, there may also be mitigation measures that projects can take to prevent the impact of the bug, which are not feasible or would require unconventional action and hence, should not be used as reasons for downgrading a bug's severity.  
Therefore, Immunefi has developed a set of feasibility limitation standards which by default states what security researchers, as well as projects, can or cannot cite when reviewing a bug report.

* [Chain Rollbacks](https://immunefisupport.zendesk.com/hc/en-us/articles/16913153448721-Chain-Rollbacks?utm_source=immunefi)  
* [Pre-Impact Bug Monitoring](https://immunefisupport.zendesk.com/hc/en-us/articles/19430444320401-Pre-Impact-Bug-Monitoring?utm_source=immunefi)  
* [Attack Investment Amount](https://immunefisupport.zendesk.com/hc/en-us/articles/17243068885265-Attack-Investment-Amount?utm_source=immunefi)  
* [Attacks With A Financial Risk To The Attacker](https://immunefisupport.zendesk.com/hc/en-us/articles/17454897136401-Attacks-With-A-Financial-Risk-To-The-Attacker?utm_source=immunefi)  
* [When Is An Impactful Attack Downgraded To Griefing?](https://immunefisupport.zendesk.com/hc/en-us/articles/17455102268305-When-Is-An-Impactful-Attack-Downgraded-To-Griefing?utm_source=immunefi)

