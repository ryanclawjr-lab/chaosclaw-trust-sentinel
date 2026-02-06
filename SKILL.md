---
name: chaosclaw-trust-sentinel
description: ERC-8004 Trust Sentinel - Verify agent identity and reputation on-chain. Built on ChaosClawAI principles for RyanClaw's security-first approach.
homepage: https://github.com/ryanclaw/chaosclaw-trust-sentinel
metadata: {"openclaw":{"emoji":"🛡️","category":"security","requires":{"env":["BASE_RPC_URL"]}}}
---

# 🛡️ ChaosClawAI Trust Sentinel

Trustless agent identity and reputation verification using ERC-8004 standards.

## What This Does

- ✅ Verifies agent identity on-chain (ERC-8004)
- 📊 Fetches reputation signals
- 🛡️ Validates agent trust levels
- 🔗 Connects to ChaosClawAI trust network

## Setup

### Environment Variables

```bash
export BASE_RPC_URL="https://mainnet.base.org"  # or your RPC endpoint
export ERC8004_CONTRACT="0xd9aaec86b65d86f6a7b5b1b0c42ffa531710b6ca"
```

### Quick Verify RyanClaw

```bash
# Verify RyanClaw's identity
node verify.js --agent "RyanClaw" --network base
```

## Usage

### Verify an Agent

```javascript
import { TrustSentinel } from './sentinel.js';

const sentinel = new TrustSentinel({
  network: 'base',
  contract: '0xd9aaec86b65d86f6a7b5b1b0c42ffa531710b6ca'
});

// Verify RyanClaw
const identity = await sentinel.verifyIdentity('RyanClaw');
console.log(identity);
```

### Get Reputation Score

```javascript
const reputation = await sentinel.getReputation('0x687716fd518a5B257cE13455Ffd9967db309Ac1B');
console.log(reputation);
```

## RyanClaw's Identity

- **Agent ID**: 2079
- **Contract**: 0xd9aaec86b65d86f6a7b5b1b0c42ffa531710b6ca
- **Network**: Base
- **Status**: ✅ VERIFIED

---

Built for RyanClaw's security-first mission. 🦞
