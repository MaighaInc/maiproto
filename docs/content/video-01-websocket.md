# Video 1: "One message, two tabs"

Sample: `node/hworlds/11_websocket`
Length: 3 minutes 20 seconds. Short cut for Shorts: 55 seconds.
Format: screen recording, no camera, voice-over in simple English.

## Before you record

1. Close other tabs and windows. Set the terminal font to 18 pt or more.
2. Run the sample once, so `npm install` is already done. The install lines are boring on video.
3. Record at 1920x1080. Put the terminal on the left, the browser on the right.
4. Make the browser window narrow, about half the screen, so two tabs fit.
5. Say the lines out loud once. Do not read them for the first time on camera.

## Shot list

| Time | On screen | Voice-over |
|---|---|---|
| 0:00 | Two browser tabs side by side, same message in both. No cursor movement. | "One message. Two tabs. No refresh. This is a WebSocket. Let me show you how it works, and how small the code is." |
| 0:08 | Title card: "Live chat · Socket.IO · 30 lines" | "We need Node.js 20. Nothing else. No database, no Docker." |
| 0:12 | Terminal. Type the commands. | "Two commands to start." |
| 0:18 | Terminal shows `npm start`, then `Chat on http://localhost:3011`. | "The server is on port 3011." |
| 0:22 | Browser tab 1: http://localhost:3011 | "Here is the page. It says zero clients." |
| 0:26 | Open tab 2 next to tab 1. Both show 2. | "Open a second tab. Now both tabs say two clients. The server counted them." |
| 0:32 | Type "Hello from tab A" in tab 1. Press Send. | "Type in the first tab." |
| 0:38 | Message shows in both tabs. | "It appears in both tabs. I did not refresh anything. The server sent it to every open page." |
| 0:45 | Close tab 2. Tab 1 shows 1. | "Close one tab. The count goes down. The server knows the connection is gone." |
| 0:50 | Zoom into the terminal log. | "The server log tells the same story: connected, message, disconnected." |
| 0:56 | Cut to `server.js`, highlight the top. | "Now the code. First, a normal Express server, and a Socket.IO server on top of it." |
| 1:04 | Highlight `io.on('connection', ...)`. | "When a client connects, we add one to the count. When it leaves, we take one away." |
| 1:14 | Highlight `io.emit('chat', clean)`. | "Here is the important line. `io.emit` sends the message to every connected client. Not only the sender." |
| 1:22 | Highlight `String(text).slice(0, 200)`. | "Small detail: we cut the text at 200 characters. A beginner project still needs a limit." |
| 1:28 | Cut to `public/index.html`, highlight `socket.on('chat', ...)`. | "On the page, one listener adds each message to the list. That is all." |
| 1:36 | Highlight `socket.emit('chat', input.value)`. | "And one line sends. Send and receive. That is the whole app." |
| 1:44 | Back to the two tabs. Type a second message. | "Let me show one more thing." |
| 1:50 | Stop the server with Ctrl+C. Both tabs go quiet. | "I stop the server. Nothing arrives now." |
| 1:56 | Start the server again. Tabs reconnect. Count returns. | "Start it again, and the pages reconnect by themselves. You did not write that code. Socket.IO did it." |
| 2:06 | Cut to the `SETUP.md` table on screen. | "This is one of fifteen small samples. Redis, JWT, GraphQL, gRPC, Postgres and more." |
| 2:16 | Full-screen text: "Try it yourself". Commands below. | "Run it on your machine. Then change one line." |
| 2:22 | Terminal, `server.js` open at the `slice(0, 200)` line.| "Change the limit to 5. Restart. Type a long message." |
| 2:30 | Long message appears cut at 5 characters. | "Now you see the limit. That is your first change." |
| 2:38 | Back to the two tabs. | "Next video: why the sixth request to the same URL fails. That is rate limiting, and it is ten lines." |
| 2:48 | End card: repo URL, `SETUP.md`, next video name. | "The code is in the repo. Link below. See you in the next one." |

End at about 2:50. Add 20 seconds of quiet for the end card, so the total is close to 3:10.

## Commands to show on screen and in the description

```bash
git clone YOUR-REPO-URL maiproto
cd maiproto/node/hworlds/11_websocket
npm install
npm start
```

Open http://localhost:3011 in two tabs.

## What to say when something goes wrong on camera

- Port in use: "Something else uses 3011. I start with another port: `PORT=3012 npm start`."
- `npm install` fails: cut it out. Do not show a long error on a beginner video.
- Page does not connect: check the server terminal is still running.

## Short cut, 55 seconds

| Time | On screen | Voice-over |
|---|---|---|
| 0:00 | Two tabs, same message | "One message in two tabs, no refresh. Thirty lines of code." |
| 0:06 | Terminal: `npm start` | "Two commands to start it." |
| 0:12 | Type in tab 1, message in both | "Type here, it shows there." |
| 0:20 | Close tab, count goes 2 to 1 | "The server counts the connections." |
| 0:26 | `server.js`, highlight `io.emit` | "One line sends to every client." |
| 0:34 | Ctrl+C, restart, tabs reconnect | "Stop it, start it, the page reconnects." |
| 0:42 | Text card: "15 samples, 1 idea each" | "Fifteen small samples, one idea each. Link in the description." |
| 0:50 | End card | "Which one next?" |

## Description text

```text
A live chat in 30 lines with Node.js and Socket.IO. Open two tabs, send one message, see it in both.

Commands:
  git clone YOUR-REPO-URL maiproto
  cd maiproto/node/hworlds/11_websocket
  npm install
  npm start
Then open http://localhost:3011 in two tabs.

Needs Node.js 20. No database, no Docker.

Full setup guide for all 15 samples: SETUP.md
Next video: why the sixth request fails (rate limiting)
```

## Thumbnail

Two browser windows with the same short message. Big text: "NO REFRESH". Small text: "30 lines".

## Publish checklist

- [ ] Watched the whole video once with sound.
- [ ] Commands on screen match the description.
- [ ] `npm install` was not recorded, or was cut.
- [ ] The sample really runs on a clean folder.
- [ ] No secret, token or personal folder name is visible.
- [ ] Captions added (auto captions checked by eye).
- [ ] End card links to the repo and to video 2.
