---
title: Run your own room server
description: Host the game's online rooms yourself with Docker - a compose file, docker run, HTTPS, settings, updates, and how many rooms one server holds. Plus the plan for LAN games.
sidebar:
  order: 3
---

Online rooms run on the game's official server unless you choose another one. You can run the same server yourself, on
a home server, a NAS, a Raspberry Pi or a small cloud machine, and play with your group there.

- **One server runs many rooms at the same time**, each with its own code, players, watchers and chat.
- **Only rooms move to your server**: hosting, joining, watching and **Live now**. Cloud sync, sending saves, global
  stats and replay links keep using the official server.
- Single player and offline play never depend on any server.

You need Docker, and for friends outside that computer, a domain name.

## The image

Every game release from v1.7.0 on publishes a Docker image. It is free, and you don't need an account to download it. The
same image is in two places, so use whichever you like:

| Registry | Image |
| --- | --- |
| GitHub's container registry (GHCR) | `ghcr.io/quincarter/mc-room-server` |
| Docker Hub | `lquincarter/mc-room-server` |

The examples on this page use GHCR. For Docker Hub, change only the image name. Both have the same tags:

| Tag | What you get |
| --- | --- |
| `latest` | The newest full release of the game. |
| `1.7.0` (a game version, without the `v`) | The server built from that release. It never changes to another version. |

It runs on 64-bit Intel and AMD machines and on 64-bit ARM, such as a Raspberry Pi 4 or 5 with a 64-bit system.

## Start it with Docker Compose

This is the way to run it that we recommend: your settings stay in one file, and updating is one command. Save this as
`docker-compose.yml`:

```yaml
services:
  room-server:
    image: ghcr.io/quincarter/mc-room-server:latest
    restart: unless-stopped
    ports:
      - "127.0.0.1:8787:8787"
    environment:
      SERVER_NAME: "My room server"
    volumes:
      - room-data:/data

volumes:
  room-data:
```

Start it, then check that it answers:

```sh
docker compose up -d
curl http://localhost:8787/health
```

The answer shows the server's name, its version, and how many rooms and connections it has:

```json
{"ok":true,"server":"mc-room-server","name":"My room server","version":"1.7.0","protocol":1,"rooms":0,"sockets":0}
```

For now only this computer can reach it. The [next step](#let-players-in-over-https) opens it to players.

## Or with docker run

The same server as one command, handy for a quick try:

```sh
docker run -d --name mc-room-server --restart unless-stopped \
  -p 127.0.0.1:8787:8787 \
  -e SERVER_NAME="My room server" \
  -v mc-room-data:/data \
  ghcr.io/quincarter/mc-room-server:latest
```

## Let players in over HTTPS

The browser version and the phone apps only open secure connections, so players need an `https://` address. A reverse
proxy gives the server one. With [Caddy](https://caddyserver.com/), which gets the certificate for you, replace the
compose file with this one and put a `Caddyfile` beside it, with your own domain name:

```yaml title="docker-compose.yml"
services:
  room-server:
    image: ghcr.io/quincarter/mc-room-server:latest
    restart: unless-stopped
    environment:
      SERVER_NAME: "My room server"
      TRUST_PROXY: "true"
    volumes:
      - room-data:/data

  caddy:
    image: caddy:2
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile
      - caddy-data:/data

volumes:
  room-data:
  caddy-data:
```

```txt title="Caddyfile"
rooms.example.com {
  reverse_proxy room-server:8787
}
```

Point the domain at the machine, open ports 80 and 443, and run `docker compose up -d` again. Check
`https://rooms.example.com/health` in a browser.

Another reverse proxy or a Cloudflare Tunnel works too, as long as it passes WebSocket connections through.

:::caution[Keep the proxy the only way in]
`TRUST_PROXY` makes the server believe the player addresses the proxy reports. If port 8787 can also be reached
directly, anyone can claim any address and get around the limits. That is why the room server publishes no port in this
file. If your proxy runs outside Compose, publish the port as `127.0.0.1:8787:8787`.
:::

## Choose your server in the game

1. Open **Settings › More › Room server** and choose **Custom**.
2. Type the address, such as `rooms.example.com`, and press **Check**. The game shows the server's name and version.
3. Press **Save**.

Everyone who plays together does the same, before opening a room's join link. The link doesn't say which server the room
is on yet ([#1456](https://github.com/quincarter/marvel-champions-digital-game/issues/1456)).

Your server works on its own. It doesn't connect to the official server or to other people's servers. Your
rooms appear under **Live now** only for players on your server.
**Official** takes you back in one tap.

## Settings

Set these under `environment` in the compose file, or with `-e` in `docker run`.

| Variable | Default | What it does |
| --- | --- | --- |
| `SERVER_NAME` | `Room server` | The name the game shows for your server. |
| `TRUST_PROXY` | off | Set `true` behind your own reverse proxy (see above). |
| `ROOMS_PER_IP_PER_DAY` | `20` | Rooms one network address may create in 24 hours. |
| `ROOM_LOOKUPS_PER_IP_PER_HOUR` | `60` | Room codes one network address may look up in an hour. Joining by code is one lookup. |
| `MAX_ROOM_PARTICIPANTS` | `25` | People one room holds, watchers included. |
| `MAX_ROOM_MESSAGE_BYTES` | `65536` | The largest single room message. |
| `MAX_ROOM_LOG_BYTES` | `8388608` (8 MiB) | The largest game one table holds. |
| `SEND_BUFFER_BYTES` | `268435456` (256 MiB) | Memory for messages waiting on slow connections, all rooms together. |
| `ALLOWED_ORIGINS` | the game's sites and apps | Which web pages may use the server. Leave it alone unless you host the game too. |
| `PORT` | `8787` | The port inside the container. |

### Name your server

`SERVER_NAME` is the name players see when they add your server, up to 40 characters of it:

```yaml
    environment:
      SERVER_NAME: "Friday Game Night"
```

Run `docker compose up -d` again to apply a change.

### Where the data is

The only volume is `/data`. It holds one file, `rooms.sqlite`, with the open rooms.

### Many tables in one place

A game night, a club or a tournament usually shares one internet connection, so every player counts as the same network
address. Raise the two limits that count by address:

```yaml
    environment:
      SERVER_NAME: "Friday game night"
      TRUST_PROXY: "true"
      ROOMS_PER_IP_PER_DAY: "200"
      ROOM_LOOKUPS_PER_IP_PER_HOUR: "1000"
```

The server doesn't run tournaments or brackets itself.

## Update it

```sh
docker compose pull
docker compose up -d
```

Rooms that are open stay open: players reconnect when the server is back.

A room's players all need the host's version of the game. If your group updates together, `latest` is fine. If not, use
your group's version as the tag (`mc-room-server:1.7.0`) and change it when you all update. The game warns you when the
server's version differs from yours.

With `docker run`, pull the new image, remove the old container with `docker rm -f mc-room-server`, and run the same
command again. The volume keeps the rooms.

## Back it up

A room lasts only while people use it, so there is little to lose. To keep a copy anyway, stop the server first:

```sh
docker compose stop room-server
docker compose cp room-server:/data/rooms.sqlite ./rooms.sqlite
docker compose start room-server
```

## What to know before you play on one

- **The owner can read the rooms.** Whoever runs a server can read the games played there, the chat and the online
  names. Play on a server run by someone you trust.
- **No change of host yet.** On the official server, another player takes over when the host leaves. On your own server
  the game waits for the host to come back. If the host closes the room, each player keeps the game as a single-player
  save.
- **Accounts aren't checked there.** Signing in and cloud sync stay with the official server.

## LAN games (planned)

Planned in [#956](https://github.com/quincarter/marvel-champions-digital-game/issues/956): the Windows, macOS and Linux apps run this same server on the host's computer, so friends on the
same network can play with no internet at all.

- Desktop apps host LAN games and find them automatically. Android finds and joins them.
- The web and iOS versions join by address where the platform allows. Browsers can't discover devices on the network, and
  a secure page can't open a plain connection to a local address, so this is limited at first.
- If the host leaves, the room goes with them, and everyone keeps their own copy as a single-player game.

## An always-on host (planned)

Planned in [#1396](https://github.com/quincarter/marvel-champions-digital-game/issues/1396): your server runs the rules engine and hosts the game itself, so every player is just a seat and the
game goes on when anyone's phone locks. It is also what would let Civil War Competitive hide everything from everyone,
host included ([#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924)). The official server can't do this: the engine doesn't fit Cloudflare's free plan.
