const fs = require('fs');
const path = require('path');

const CONVERSATION_ID = '64edabfa-12a2-49a6-b300-9130de50696c';
const TRANSCRIPT_PATH = path.join(
  process.env.HOME,
  '.gemini/antigravity/brain',
  CONVERSATION_ID,
  '.system_generated/logs/transcript.jsonl'
);

const MAX_TOKENS = 1_000_000;

function renderProgressBar(percentage, width = 30) {
  const filled = Math.round((percentage / 100) * width);
  const empty = width - filled;
  const bar = '█'.repeat(filled) + '░'.repeat(empty);
  return `[${bar}]`;
}

function updateMonitor() {
  if (!fs.existsSync(TRANSCRIPT_PATH)) {
    console.log('Waiting for transcript log file...');
    return;
  }

  try {
    const content = fs.readFileSync(TRANSCRIPT_PATH, 'utf8').trim();
    if (!content) return;

    const lines = content.split('\n');
    let totalChars = 0;
    let userMessages = 0;
    let agentResponses = 0;
    let toolCalls = 0;

    for (const line of lines) {
      try {
        const step = JSON.parse(line);
        totalChars += line.length;
        if (step.source === 'USER_EXPLICIT') userMessages++;
        else if (step.type === 'PLANNER_RESPONSE') agentResponses++;
        else toolCalls++;
      } catch (e) {
        // Skip malformed partial lines if writing
      }
    }

    const approxTokens = Math.round(totalChars / 4);
    const percentUsed = (approxTokens / MAX_TOKENS) * 100;
    const remainingTokens = MAX_TOKENS - approxTokens;

    console.clear();
    console.log('\x1b[36m%s\x1b[0m', '==================================================');
    console.log('\x1b[1m\x1b[33m%s\x1b[0m', '   ⚡ ANTIGRAVITY LIVE TOKEN & CONTEXT MONITOR');
    console.log('\x1b[36m%s\x1b[0m', '==================================================');
    console.log(`📡 Session ID:       \x1b[90m${CONVERSATION_ID}\x1b[0m`);
    console.log(`⏱️ Last Updated:     \x1b[32m${new Date().toLocaleTimeString()}\x1b[0m`);
    console.log('--------------------------------------------------');
    console.log(`📊 Context Usage:    \x1b[1m\x1b[35m${percentUsed.toFixed(2)}%\x1b[0m`);
    console.log(`   ${renderProgressBar(percentUsed)}`);
    console.log(`\n🎯 Active Tokens:    \x1b[1m\x1b[32m~${approxTokens.toLocaleString()} tokens\x1b[0m`);
    console.log(`🛡️ Remaining Budget:  \x1b[1m\x1b[34m~${remainingTokens.toLocaleString()} tokens\x1b[0m`);
    console.log(`📦 Max Window:       1,000,000 tokens`);
    console.log('--------------------------------------------------');
    console.log(`📝 Total Steps:      ${lines.length}`);
    console.log(`   ├─ User Inputs:   ${userMessages}`);
    console.log(`   ├─ Agent Replies: ${agentResponses}`);
    console.log(`   └─ Tool Calls:    ${toolCalls}`);
    console.log('\x1b[36m%s\x1b[0m', '==================================================');
    console.log('\x1b[90m(Watching for changes in real-time... Press Ctrl+C to exit)\x1b[0m');
  } catch (err) {
    // Ignore read race conditions during active writes
  }
}

// Initial render
updateMonitor();

// Watch file changes every 1 second
fs.watchFile(TRANSCRIPT_PATH, { interval: 1000 }, updateMonitor);
