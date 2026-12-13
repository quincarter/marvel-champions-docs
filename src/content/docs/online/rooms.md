---
title: Online rooms
description: Watching a live game, hosting and joining rooms, playing together on your own devices, Epic Multiplayer and Civil War Competitive.
sidebar:
  order: 1
---

Online play is opt-in, from **Play online** on the Title screen. Single-player games don't need a room or an internet
connection and work fully offline. Some optional features do use the network when you turn them on: sync across
devices, sending saves to another device, sharing anonymous results to the global stats, and live watching.

## Watch a live game

Open a game's watch link, or the **Watch live** button on its Discord card, to follow every move as it happens, with a
LIVE marker. Watching uses the same viewer as replays.

A game on [someone's own server](/online/self-hosting/#choose-your-server-in-the-game) works the same way: its link names
the server, and the game asks for that server's password before it opens. Those games have no button on Discord.

## Host or join a room

- **Host a room** to get a 6-character code and a link to share. **Join** with the code or the link.
- A room on [someone's own server](/online/self-hosting/#choose-your-server-in-the-game) also needs that server's password,
  once per device. The link names the server; with only the code, choose it under **Change server** first.
- Set your **online name**, take a **seat** in the lobby, and **chat**.
- Each player picks their own hero and deck, custom decks included. The host checks every deck at **Start**.
- The host chooses **Strict** or **Host control** play, who may **Undo**, and whether the room is listed under
  **Live now** for anyone to watch. That list updates by itself while you look at it, and shows how many more players a
  room is looking for.
- Everyone must run the same version of the game. If you don't, the lobby says who needs to update. The web version and
  the apps can run different code, so open the room in the same kind of version as the host.

To play on one network with no internet, host a [LAN game](/online/lan-games/) instead.

## Playing together

- Seated players play their own heroes from their own devices. A line at the top says whose turn it is.
- You can send **requests** to the host, take over or hand off an absent player's seat, chat during the game, and use
  **Show my hand** for teaching games.
- The lobby and the Pause menu show each player's **ping**, so you can see whose connection is slow.
- A reload puts you back in your room. If the host closes the room, guests keep the game as a single-player save.

## Move to another device

You can carry on from your phone, tablet or computer in the middle of a game. The old device switches to watching, and
nothing in the game is lost.

- **With cloud sync on:** open **Play online** on the other device and press **Continue here**.
- **Without it, or on someone's own server:** press **Move to another device** in the Pause menu. It shows a code, a link and a
  QR code for the other device. They work once, for five minutes. Don't share them: anyone who has one can take your seat.

Both devices need the same version of the game and the same mods. If you are the host, your hero can move, but the game still runs on the
first device, so keep it open.

## When the host leaves

The game goes on without the host. The host can name up to three seated players as **Co-hosts**, in order.

- **The host disconnects:** the room waits 60 seconds for them. Then the first co-host who is connected becomes the host.
  With no co-host there, any seated player can take over. In a Competitive room, the host's teammates come first.
- **The host has to go:** **Hand over hosting** passes the game to a seated player without the wait.
- The new host needs the same version of the game and the same mods. A host who comes back later joins as a player.

This works on the official server, but not yet on
[your own server](/online/self-hosting/#what-to-know-before-you-play-on-one). It isn't ready for Epic rooms
either: they have no co-hosts and no **Hand over hosting**, a table whose host disconnects may have to wait for them, and
nobody can take over for the organizer.

## Play a campaign together

The host picks **Campaign** and one of their runs, and each player takes one of its heroes. See
[Campaigns online](/play/campaigns/#campaigns-online).

## Epic Multiplayer and Competitive

- **Trickster Takeover** Epic Multiplayer: several tables against one shared Loki, God of Lies, with a pod strip,
  attacks and thwarts across tables on Mangog and the Door Between Worlds, and watchers switching tables.
- **Civil War Competitive**: two teams (1v1 or 2v2), each sealing a scenario for the other, leader against leader, with
  Choosing Sides and a tie-break result sheet. Competitive games count as played only.

## Results and achievements

Each device keeps its own result of a room game, and achievements and points follow the seats it played. There are 49
multiplayer achievements for playing together, Epic, Competitive, watching and hosting.

## How a room works

The **host's device runs the only copy of the rules engine** that decides anything. The room, on the game's server
(or [your own](/online/self-hosting/)), orders and relays the host's game log; watchers and seated players replay that log. A seated player's move is a
proposal: the host's engine checks it, and the result reaches everyone through the log. See
[How it works](/how-it-works/architecture/#online-rooms) for the details, and [What's next online](/online/roadmap/)
for what is planned.

:::caution[What "hidden" means in a room today]
Every seat's device holds and replays the **whole** game log, including each player's hand and the Competitive
scenarios each team sealed. The game hides what you shouldn't see **on screen only**: a modified copy of the game could
read it from the log. Hiding information at the protocol level, so a seat never receives what it shouldn't see, is
planned for Competitive rooms ([#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924)) and isn't in the game yet. Play Competitive with people you trust.
:::
