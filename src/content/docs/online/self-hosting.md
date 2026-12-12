---
title: Run your own room server
description: Host the game's online rooms yourself with Docker - a compose file, docker run, HTTPS, the password, settings, updates, and how many rooms one server holds. Plus the plan for LAN games.
sidebar:
  order: 3
---

Online rooms run on the game's official server unless you choose another one. You can run the same server yourself, on
a home server, a NAS, a Raspberry Pi or a small cloud machine, and play with your group there.

- **One server runs many rooms at the same time**, each with its own code, players, watchers and chat.
- **Only rooms move to your server**: hosting, joining, watching and **Live now**. Cloud sync, sending saves, global
  stats and replay links keep using the official server.
- **Only people with its password get in**, to host, join or watch.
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
      # What players type to use this server, 8 to 128 characters. Left out, the server makes one.
      # SERVER_PASSWORD: ""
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
{"ok":true,"server":"mc-room-server","name":"My room server","version":"1.7.0","protocol":1,"password":true,"rooms":0,"sockets":0}
```

This check is the one thing that needs no password. For everything else, players need the one the server made at its
first start. `docker compose logs room-server` shows it, or [choose your own](#the-password).

For now only this computer can reach the server. The [next step](#let-players-in-over-https) opens it to players.

## Or with docker run

The same server as one command, handy for a quick try:

```sh
docker run -d --name mc-room-server --restart unless-stopped \
  -p 127.0.0.1:8787:8787 \
  -e SERVER_NAME="My room server" \
  -v mc-room-data:/data \
  ghcr.io/quincarter/mc-room-server:latest
```

`docker logs mc-room-server` shows the password it made. To choose your own, add `-e SERVER_PASSWORD="..."`.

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
      # What players type to use this server, 8 to 128 characters. Left out, the server makes one.
      # SERVER_PASSWORD: ""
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

1. Open **Play online** and press **Change server**. It is in **Settings › More › Room server** too.
2. Choose **Custom**, type the address, such as `rooms.example.com`, and press **Check**. The game shows the server's
   name and version.
3. Type the **Server password** and press **Save**.

A device asks for the password once. It keeps a key the server gave it, not the password.

**Friends can skip this with a join link.** The link you copy in the lobby names your server, so the game asks them for
its password and takes them to the room. Someone who joins with only the code chooses the server first.

Your server works on its own. It doesn't connect to the official server or to other people's servers. Your
rooms appear under **Live now** only for players on your server. To see the official rooms beside yours, press
**Official rooms too**: each room then has a badge, **Official** or **Self-hosted**. Joining an official room uses the
official server for that room only, and the rooms you host stay on yours.

**Official**, under **Change server**, takes you back.

## Settings

Set these under `environment` in the compose file, or with `-e` in `docker run`.

| Variable | Default | What it does |
| --- | --- | --- |
| `SERVER_NAME` | `Room server` | The name the game shows for your server. |
| `SERVER_PASSWORD` | made by the server | What players type to use your server, 8 to 128 characters ([more](#the-password)). |
| `TRUST_PROXY` | off | Set `true` behind your own reverse proxy (see above). |
| `ROOMS_PER_IP_PER_DAY` | `20` | Rooms one network address may create in 24 hours. |
| `ROOM_LOOKUPS_PER_IP_PER_HOUR` | `60` | Room codes one network address may look up in an hour. Joining by code is one lookup. |
| `MAX_ROOM_PARTICIPANTS` | `25` | People one room holds, watchers included. |
| `MAX_ROOM_MESSAGE_BYTES` | `65536` | The largest single room message. |
| `MAX_ROOM_LOG_BYTES` | `8388608` (8 MiB) | The largest game one table holds. |
| `SEND_BUFFER_BYTES` | `268435456` (256 MiB) | Memory for messages waiting on slow connections, all rooms together. |
| `ALLOWED_ORIGINS` | the game's sites and apps | Which web pages may use the server. Leave it alone unless you host the game too. |
| `PORT` | `8787` | The port inside the container. |
| `ADMIN_PORT` | off | Set `8788` to open the [admin panel](#see-who-is-on-it). |
| `ADMIN_TRUST_PROXY` | off | Set `true` only if a reverse proxy of yours is the only way to the admin panel. |

### Name your server

`SERVER_NAME` is the name players see when they add your server, up to 40 characters of it:

```yaml
    environment:
      SERVER_NAME: "Friday Game Night"
```

Run `docker compose up -d` again to apply a change.

### The password

Every server has a password. Without it nobody can host, join, watch or list rooms on yours.

- **Leave `SERVER_PASSWORD` out** and the server makes one at its first start, keeps it, and prints it in the log:
  `docker compose logs room-server`.
- **Choosing your own?** If the internet can reach your server, take a long one, such as four or five words. In a compose
  file, write a `$` as `$$`.
- **To change it**, change `SERVER_PASSWORD` and run `docker compose up -d`. Everyone is asked for the new one, also
  players in the middle of a game. Their rooms and seats wait for them.
- **Ten wrong passwords in 15 minutes** make a network address wait before it can try again. Players who are already in
  don't notice.

### When everyone counts as one address

The server counts wrong passwords and rooms by network address. Some setups hide where a connection came from, so
everyone shares those limits: Docker Desktop on Windows and macOS, rootless Docker, and a reverse proxy without
`TRUST_PROXY`. Docker Engine on Linux shows the real addresses, and so does a proxy that sees them itself.

### Where the data is

The only volume is `/data`. It holds the open rooms (`rooms.sqlite`), the password and the key behind every player's
sign-in (`access.json`), and the admin panel's users (`admin.sqlite`).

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

## See who is on it

The server has an admin panel that shows the open rooms, who is in them, their devices, pings and IP addresses, and how
long the server has been running. It is off until you give it a port. Add these lines to your compose file, and leave the
players' port as it is:

```yaml
services:
  room-server:
    environment:
      ADMIN_PORT: 8788
    ports:
      - "127.0.0.1:8788:8788"
```

Run `docker compose up -d`, then open `http://localhost:8788` on that computer. The user name is `admin`. The first start
prints a one-time password in the log (`docker compose logs room-server`), and the panel asks you to replace it. This
makes a new one if you lose it:

```sh
docker compose exec room-server node room-server.mjs reset-admin
```

:::caution[Keep the panel off the internet]
Players never need it. To open it from another computer, use a VPN or an SSH tunnel:
`ssh -L 8788:localhost:8788 your-server`.
:::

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

Rooms last only while people use them, but the password and everyone's sign-in are worth keeping. Copy the whole data
volume while the server is stopped. `<project>` is the name of the folder your compose file is in (`docker volume ls`
shows it):

```sh
docker compose stop room-server
docker run --rm -v <project>_room-data:/data -v "$PWD/room-backup":/backup alpine cp -a /data/. /backup/
docker compose start room-server
```

Keep the copy private, since it holds the password. A server that starts without `access.json` asks everyone for the
password again, and makes a new password if you didn't set one.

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
