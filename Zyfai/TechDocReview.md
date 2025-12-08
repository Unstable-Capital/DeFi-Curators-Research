# zyfai

- questions
    - not on mainnet and why? is it cuz of gas sponsorship?
    - “stable coin and single-sided positions” strategy?
    - “leveraged position” and “delta-neutral” strategies?
    - when do rebalancing happen across accounts, basically do you scan 12 times per day and do rebalance at those specific times or do you batch certain amount of funds together and space them throughout the day (more than 12 times)?
        - what’s the system architecture? is there a server that calculates when a rebalance is needed and make request to the server that computes the rebalance actions?
        - why does higher position size get a higher yield? is it mostly from more rebalancing? i would actually expect the reverse. also if L2 gas is very low, why not do more rebalancing for the lower sized position as well if more the higher yield?
            
            [ZyFAI smart-account documentation](https://docs.zyf.ai/)
            
    - wdym the agent checks for slippage (i’d expect there to be none as it’s literally just lending money out?)
    - how do you do market outreach for larger holders?
    - why just USDC? it should be easy to implement all other tokens as i think the hard part is adapter to multiple protocols and obviously you have that already for USDC?
    - cross chain and Warp? is it basically a bridge aggregator?
    - potential loss (if bad debt)? is there insurance?
- smart contract frontend
    - ERC 7579 smart wallet from gnosis that defines executions allowed
    - ERC 4337 paymaster from Pimlico for gasless transactions
- closed source backend (solver / curator)
    - work flow (see graph below): user creates smart wallet and approves signer (bot / agent) of smart wallet that executes trade on chain. smart wallet defines protocol filters
        - use session keys for temporary bot access
        - basically user still has their “private key” or full controll over the smart wallet, but the bots are allowed to do whatever they want defined by the preset of actions
    - strategy:
        - “At this stage, it focuses exclusively on stablecoins and single-sided positions, ensuring both simplicity and capital safety.”
            - I’m not sure what they mean by “single-sided positions”?
        - safe vs yieldor strategy
            - safe is basically rebalancing among the lending pools
            - yieldor includes (yet to come) delta neutral strategy and airdrops (this sounds a bit harder to track and probably very labor intensive)
                - leveraged positions? (not sure how is this implemented, but they claim to use this list of protocols, need to research a bit more: [AAVE](https://aave.com/), [Morpho](https://morpho.org/), [Fluid](https://fluid.io/), [Compound](https://compound.finance/), [Moonwell](https://moonwell.fi/), [Spark](https://spark.fi/), [Euler](https://app.gitbook.com/s/xDIVArBvg9fHkKJRNMXA), [Silo](https://silo.finance/), [YieldFi](https://yield.fi/), [Harvest Finance](https://www.harvest.finance/), [Wasabi](https://wasabi.xyz/).)
        - rebalancing depending on position size (100k+ is the largest with 12 rebalances)
        - VERY interesting optimizations: [https://docs.zyf.ai/zyfai-smart-account/rebalancing-tiers-and-engine](https://docs.zyf.ai/zyfai-smart-account/rebalancing-tiers-and-engine)
            - stranded liquidity (exit position when sudden exit happens in the pool to avoid stranded liquidity); also select pool that has much more liquidity than position size (this is quite smart)
            - compares gas cost of moving funds against added APY
            - analyze APY stability (to avoid chasing ephemeral high yields)
            - future feature: cross chain liquidity (very interesting!) and doesn’t seem too hard to implement, probably need to do a bridge aggregator and check for slippage
                - they say they will use warp: [https://www.rhinestone.dev/blog/go-multi-chain-at-warp-speed](https://www.rhinestone.dev/blog/go-multi-chain-at-warp-speed)
                - is warp basically a bridge aggregator?
    - not really AI (but branded so):  “After months of research on LLMs and agent-based systems applied to numerical datasets, we decided to adopt a rule-based implementation to reallocate users’ funds based on multiple rebalancing checks.”
        - Also I don’t think LLM will be useful in this at all…
- security (this is very interesting)
    - smart account vs vaults: [https://docs.zyf.ai/zyfai-smart-account/smart-account-vs-vaults](https://docs.zyf.ai/zyfai-smart-account/smart-account-vs-vaults)
        - the crux is that smart account holds user’s own funds and has fewer incentives for hackers to hack than a vault with a giant pot of funds
        - vault is also governed by admin / multisig which has a risk of embezzlement while smart account is guarded by the user themselves
- performance
    - with just lending pools, the results seem quite impressive (~20% APY with incentives and ~10% without): [https://zyfiofficial.medium.com/zyfai-september-yield-report-145-02-yield-boost-6-89m-tvl-and-multichain-expansion-dec8cb99d5aa](https://zyfiofficial.medium.com/zyfai-september-yield-report-145-02-yield-boost-6-89m-tvl-and-multichain-expansion-dec8cb99d5aa)
        - might be a factor of smaller positions

[ZyFAI smart-account documentation](https://docs.zyf.ai/)