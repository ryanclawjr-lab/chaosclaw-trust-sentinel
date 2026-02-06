#!/usr/bin/env node
/**
 * 🛡️ RyanClaw ERC-8004 Verification
 * ChaosClawAI Trust Sentinel
 */

import { TrustSentinel } from './sentinel.js';

const RYANCLAW = {
  name: 'RyanClaw',
  agentId: '2079',
  wallet: '0x687716fd518a5B257cE13455Ffd9967db309Ac1B',
  contract: '0xd9aaec86b65d86f6a7b5b1b0c42ffa531710b6ca',
  txHash: '0x106556a99969783241bb6b58446a303f424ac99fdb50f847ecc6c75e62fb071e'
};

async function main() {
  console.log('');
  console.log('╔══════════════════════════════════════════════════════════════╗');
  console.log('║     🛡️  CHAOSCLAWAI TRUST SENTINEL - RYANCLAW VERIFICATION    ║');
  console.log('╚══════════════════════════════════════════════════════════════╝');
  console.log('');
  
  const sentinel = new TrustSentinel();
  
  // Generate full report
  const report = await sentinel.generateReport(
    RYANCLAW.name,
    RYANCLAW.wallet,
    RYANCLAW.agentId
  );
  
  // Display results
  console.log('📋 AGENT INFORMATION');
  console.log('─'.repeat(60));
  console.log(`   Name:      ${report.agent.name}`);
  console.log(`   Agent ID:  ${report.agent.tokenId}`);
  console.log(`   Wallet:    ${report.agent.wallet.slice(0, 8)}...${report.agent.wallet.slice(-6)}`);
  console.log(`   Network:   ${report.agent.network.toUpperCase()}`);
  console.log('');
  
  console.log('🔍 IDENTITY VERIFICATION');
  console.log('─'.repeat(60));
  console.log(`   Status:    ${report.identity.verified ? '✅ VERIFIED' : '⚠️  PARTIAL'}`);
  console.log(`   Method:    ${report.identity.method || 'N/A'}`);
  if (report.identity.owner) {
    console.log(`   Owner:     ${report.identity.owner.slice(0, 8)}...`);
  }
  if (report.identity.transaction) {
    console.log(`   Tx Block:  ${report.identity.transaction.block}`);
    console.log(`   Tx Status: ${report.identity.transaction.status}`);
  }
  console.log('');
  
  console.log('📊 REPUTATION STATUS');
  console.log('─'.repeat(60));
  if (report.reputation.verified) {
    console.log(`   Status:    ✅ AVAILABLE`);
    console.log(`   Score:     ${report.reputation.score}`);
    console.log(`   Trust:     ${report.reputation.trustLevel}`);
  } else {
    console.log(`   Status:    ⚠️  Not yet available`);
    console.log(`   Note:      ${report.reputation.error || 'Contract interface mismatch'}`);
  }
  console.log('');
  
  console.log('═'.repeat(60));
  console.log('📝 VERIFICATION SUMMARY');
  console.log('═'.repeat(60));
  console.log('');
  console.log(`   ✅ Verified:    ${report.summary.isVerified ? 'YES' : 'NO'}`);
  console.log(`   🛡️  Trust Level: ${report.summary.trustLevel}`);
  console.log(`   💡 Recommendation: ${report.summary.recommendation}`);
  console.log('');
  console.log(`   ${report.summary.isVerified ? '✅' : '⚠️'} RyanClaw - ERC-8004 Identity ${report.summary.isVerified ? 'CONFIRMED' : 'NEEDS REVIEW'}`);
  console.log('');
  console.log(`   🔗 Base Network: https://basescan.io/tx/${RYANCLAW.txHash}`);
  console.log('');
}

main().catch(console.error);
