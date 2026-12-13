# 24_eventSourcing

Event sourcing on PostgreSQL. You append facts, then rebuild the state from them.

## Needs

- Docker Desktop (for PostgreSQL 18)
- Node 20

## Run

```bash
cd node/hworlds/24_eventSourcing
docker compose up -d
npm install

npm run append    # add 3 events
npm run rebuild   # replay the events into a balance
```

Give Postgres a few seconds to start after `docker compose up -d`.

## What you see

`npm run append` prints each new event:

```
#1 Opened {"amount":100}
#2 Deposited {"amount":50}
#3 Withdrawn {"amount":30}
```

`npm run rebuild` prints each step and the final state:

```
#1 Opened -> balance 100
#2 Deposited -> balance 150
#3 Withdrawn -> balance 120
Replayed 3 events.
Balance for account-1: 120 (open)
```

The events are the truth. The balance is only a result of the replay.
Run `npm run append` and then `npm run rebuild` again. The balance grows, because new events are added with the next version number.

Other commands:

```bash
npm run reset          # drop the events table
docker compose down    # stop Postgres
```
