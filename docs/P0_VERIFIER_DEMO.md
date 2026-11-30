# PortaMargin P0/P1 demo surface

**Verifiable emergency collateral transfer coordination on Arbitrum.**

## Judge path

1. Open `/demo.html` for the 60–90 second product story.
2. Open `/package-diff.html` to show how a changed collateral value or haircut invalidates old approvals.
3. Open `/verifier.html` to verify the completed case directly from Arbitrum Sepolia RPC and export the evidence JSON.
4. Open `/` only when demonstrating the wallet lifecycle dashboard.

## What is real and what is simulated

- The success case in `demo.html` points to the completed Arbitrum Sepolia lifecycle and explorer evidence.
- `verifier.html` is read-only and does not call the PortaMargin backend.
- `package-diff.html` is an explicitly labelled local simulation. It sends no transactions and must not be presented as an on-chain v2 case.
- Collateral, evidence and positions are synthetic. No real assets move.

## USDG position

USDG is used as a **synthetic collateral denomination** in the demo narrative and package-diff fixture. This is not a token transfer or balance proof. Official Paxos documentation lists USDG on Arbitrum Sepolia testnet, but the current PortaMargin P0 scope deliberately does not add a token contract interaction because the product proves package agreement, not custody or settlement. Any future token interaction must use an official testnet address, a disposable case and explicit test-only labelling.

## Local run

```sh
npm install
npm run test:verifier
npm run start:api
```

Then open `http://127.0.0.1:3000/demo.html`.
