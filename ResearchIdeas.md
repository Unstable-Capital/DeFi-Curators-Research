# On chain curators research

## Motivation

With the advent of crypto ETFs in the current market cycle, institutional investors are increasingly comfortable with holding crypto on their companies' balance sheet. However, these positions generate no additional yield that are typically easy and relatively risk free to access for non-institutional and individual private key holders, e.g. staking ETH on Lido for 3% APY. While DeFi protocols like lending, decentralized exchanges, swap aggregators, etc. have existed on chain since the 2019 market cycle, individual and institutional users alike face the barriers of private key management, position rebalance (given that APYs are all variable and can have huge swings), risk analysis. To solve these problems, DeFi native bots / asset management companies (or on chain curators) can help manage and rebalance users' balance while taking a small fee. These companies will become increasingly relevant if we believe that the future of blockchain is DeFi and the future of finance is on chain, as yield seeking is the natural next step of holding any on chain asset.

## Step 1 - understand DeFi building blocks

1. Lending protocols:
- Aave (must read): the largest TVL lending market on 10+ chains.
- Morpho (must read): lending protocol with fastest TVL growth since 2024, primarily differs from Aave for offering higher TVL isolated vaults. Pay special attention to their "vaults", which are basically lending pool position rebalance bots / curators / asset management companies (kind of similar to the product we are interested in creating).

2. DEX (decentralized exchanges):
- Uniswap (must read)

3. DEX/swap aggregators (off chain solver bots / swap optimizers that computes and use liquidity from multiple DEXs market maker RFQs for maximum output)
- Kyberswap: your typical solver with large market share
- CoW swap: more like an "aggregator of aggregators" that takes competing quotes from solvers

4. Bridges
- Across protocol (cross chain liquidity)

5. Be a user
- Bridge an Ethereum mainnet token to Base via native bridge or across protocol (for lower L2 trading fee in the following tests)
- Supply and take an Aave loan using Metamask
- Supply a token to a Morpho vault for yield
- Swap a token on Llamaswap (gives you competing quotes from DEX aggregators)
- Swap a token on Uniswap

## Step 2 - understand on chain curators / asset management companies

1. Lending yield optimizer (most similar to the product we are buildling)
- Morpho vault (optimizer of their own lending pools)
- Zyfai (lending optimizer with a smart contract wallet frontend): see my research report on what is a smart contract wallet:  https://paragraph.com/@steveisemployed/onboarding-the-next-billion-web3-users-a-deep-dive-into-the-technicalities-and-applications-of-account-abstraction-and-eip-4337
- Theoriq (AI managed yield, but honestly I'm not sure if it's just a buzzword for them, but they did raised a lot of funds, their alpha pool still yet to be released, and obviously you can't see their strategy which is closed source)

2. On chain asset management companies (the other shape our start up can take)
- Steakhouse Financial
- Gauntlet (they also do on chain governance but obviously has an asset management arm)

3. Yield optimizer
- Yearn finance
- Beefy finance
- Convex finance

4. Institutional grade yield
- Symbiotic (staking)

5. Yield generating stable coins
- Ethena (on chain deposit but asset management off chain)
- Resupply finance (fully on chain rehypothecation of DeFi loans)
- USD0 (treasury yield, but depegged last year)

6. RWA
- Blackrock Buidl fund (treasury bond yield on chain)
- Paxos gold (coin pegged to gold price, kind of like the on chain gold ETF)

## Step 3 - talk to some founders / engineers

1. We need to have a basic understanding of the products above to offer decent insights, so that we can get more decent insights, or the conversation can be awkward to start / carry on. We will probably approach them on LinkedIn / Telegram introducing ourselves as independent researchers or even shoot them a draft of our report (also open to potential job opportunities, though I can't say how many product roles they are offer or if any at all, but could be fun to to learn as you search eh?)

2. Even if nothing works out this can be a part of our portfolio and good for future job hunting in the industry, or maybe I can conclude that this startup idea does work and go back to my day job lol.

3. I had a friend who knew nothing about the industry and wrote a bunch of reports while connecting to founders to build her first bunch of industry connections. She started a VC after Wharton :) It's basically networking on steroids (with added technical knowledge).
