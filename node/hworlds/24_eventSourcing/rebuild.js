const { pool, stream, ensureTable } = require('./db');

// Fold one event into the current state.
function apply(state, event) {
  const amount = event.payload.amount || 0;
  switch (event.type) {
    case 'Opened':
      return { balance: amount, open: true };
    case 'Deposited':
      return { ...state, balance: state.balance + amount };
    case 'Withdrawn':
      return { ...state, balance: state.balance - amount };
    case 'Closed':
      return { balance: 0, open: false };
    default:
      console.log(`Unknown event type: ${event.type}`);
      return state;
  }
}

async function main() {
  await ensureTable();
  const { rows } = await pool.query(
    'SELECT version, type, payload FROM events WHERE stream_id = $1 ORDER BY version',
    [stream]
  );

  let state = { balance: 0, open: false };
  for (const row of rows) {
    state = apply(state, row);
    console.log(`#${row.version} ${row.type} -> balance ${state.balance}`);
  }

  console.log(`Replayed ${rows.length} events.`);
  console.log(`Balance for ${stream}: ${state.balance} (${state.open ? 'open' : 'closed'})`);
  await pool.end();
}

main().catch(async (err) => {
  console.error('Rebuild failed:', err.code || err.message || err);
  console.error('Is Postgres up? Try: docker compose up -d');
  await pool.end();
  process.exit(1);
});
