# Code Review
- Questions
    - Is the smart contract wallet logic for whitelisting user-config’ed protocols open source at all? If not, is it a Gnosis module? Technically all smart contract codes are open source on chain, but where do I find it?
    - It seems that we login with EOA signature. Is it required for Zyfai frontend book-keeping (to make sure it’s the actual wallet owner visiting the site) or for Gnosis? If for Gnosis, does it mean that we can technically add additional login methods / key shards (e.g. 2FA) via Gnosis to enable “login account abstraction”?
    - Is the APY displayed before or after fees?
- Smart contract wallet interface
    - There’s unfortunately no public GitHub repo, which is quite surprising as I’d imagine the smart contract wallet part of this (which would define the asset allocation rules) be open source
    - However, from their monthly allocation report, I found this smart contract wallet instance which has real transactions: https://basescan.org/address/0xed39c969c75153987ea341c4588557b2a36515b6#tokentxns
    - Taking the following sample transaction as an example: [https://basescan.org/tx/0xc26dd41a48ec9fa2364e75fcfe2f09b426b2c1e40435f4fe833787cdac4fb66c](https://basescan.org/tx/0xc26dd41a48ec9fa2364e75fcfe2f09b426b2c1e40435f4fe833787cdac4fb66c)
        - All smart contract wallet transactions are `handleOps`, which is executed by the smart contract wallet, which is triggered by the entry point contract (singleton on each chain), which is triggered by the transaction bundler (likely from Gnosis) with gas fee sponsored by the paymaster (likely from Gnosis), which is triggered by an arbitrary signature scheme (which includes EOA, or other methods set up by the user for Gnosis smart contract wallet), which is signed by the user.
        - `handleOps` includes `UserOps [] calldata`, which is the actual operation executed on the smart contract wallet, paymaster specifications, wallet init (only non-empty when creating wallet), and signature (used to validate the transaction).
        - Therefore, the `From` address in the transaction above is the bundler address, and the `Interacted With` address is the entry point, but the transaction/token transfers/state changes happens on the smart contract wallet
        - See next section on a review on account abstraction
    - Their smart contract wallet interface is basically a Gnosis Safe: [https://docs.zyf.ai/support/use-zyfai-through-safe-global](https://docs.zyf.ai/support/use-zyfai-through-safe-global)
        - Basically you can login from their web front-end (which also requires an Eth EOA signature) OR from Gnosis
        - Note that user EOA address is different from the smart contract wallet address and the address in the transaction above is the Gnosis Safe smart contract wallet address
- Review on account abstraction (EIP 4337)
    - A good review is my prior research report: https://paragraph.com/@steveisemployed/onboarding-the-next-billion-web3-users-a-deep-dive-into-the-technicalities-and-applications-of-account-abstraction-and-eip-4337
    - The following image is a good walk through of the steps
        - The “bundler” is similar to an EOA transaction trigger, usually sponsored by the smart contract wallet provider (e.g. Gnosis)
        - The “entry point contract” is the main coordinator or the main function that’s called to tie together all modular components of a transaction, within which:
            - bundler triggers the transaction
            - Entry point contract calls smart contract wallet’s validateOp function to verify the signature (which can be an arbitrary logic/signature scheme defined in the smart contract wallet, thus the signature/login frontend modularity)
            - Entry point contract calls paymaster’s validatePaymasterUserOp to check they have enough gas deposited in the entry point contract for gas sponsorship
            - The checks so far happen off chain (which means that it’s not a part of any transaction but just calling the contracts’ read only function via an RPC)
            - Once these checks pass, they are called again on chain, followed by the entry point contract calling the smart contract wallet’s `UserOp` to execute it on the smart contract wallet.

![image.png](https://img.paragraph.com/cdn-cgi/image/format=auto,width=1920,quality=85/https://storage.googleapis.com/papyrus_images/ae4c0b6bb40c83b76b24f555454940ec6909f8502891ef19fe1f24b685d45a06.webp)

![image.png](https://img.paragraph.com/cdn-cgi/image/format=auto,width=1920,quality=85/https://storage.googleapis.com/papyrus_images/806e6bbf71fd7f1664acc7b729fde22a1c8a7d827a506d451ab04bdce22f6a3f.webp)

- The missing pieces
    - The most interesting piece of code which I tried to recover from BaseScan is the whitelisting logic in the smart contract wallet that allows/disallows calling certain functions on certain lending protocols, which should be config’ed by the user at smart contract wallet creation time
    - However, I couldn’t find this because:
        - The smart contract wallet in the transaction above is really a Gnosis proxy.
        - I was able to find the implementation address by calling one of the proxy’s method in the js script. However, the implementation address is also a Gnosis template
        - I tried to find all module address of the Gnosis template via the js script, but there’s only one module which also appears to be a template.
        - While digging further might eventually uncover the actual whitelisting logic, it’s probably not worth the time as much. However, a review on Gnosis and Rhinestone’s smart contract wallet infrastructure / user experience might be interesting

# TODO
- The top 3 contracts listed here https://docs.zyf.ai/audits
- These are likely the only "public interfaces" we can research about them.
- Will be very interesting as the "allocation layer" of any asset manager.