---
title: Run your own room server
description: Host the game's online rooms yourself with Docker or a download for Windows, macOS or Linux - a compose file, docker run, the first-time setup, your home network or HTTPS, settings, the admin panel and updates.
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

You need Docker, or [the download for your system](#without-docker). For friends outside your home, or anyone who plays on an iPhone, in Firefox or in Safari, you also
need a domain name.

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

This is the way to run it that we recommend: one file describes the server, and updating is one command. Save this as
`docker-compose.yml`:

```yaml
services:
  room-server:
    image: ghcr.io/quincarter/mc-room-server:latest
    restart: unless-stopped
    ports:
      # This computer only, until you let players in.
      - "127.0.0.1:8787:8787"
      # The admin panel. Keep it off the internet.
      - "127.0.0.1:8788:8788"
    environment:
      ADMIN_PORT: 8788
    volumes:
      - room-data:/data

volumes:
  room-data:
```

Start it and read its log:

```sh
docker compose up -d
docker compose logs room-server
```

The log has a one-time password for the admin panel, which you need in the [next step](#set-it-up).

To check that the server answers, run `curl http://localhost:8787/health`. It shows the server's name, its version, and
how many rooms and connections it has:

```json
{"ok":true,"server":"mc-room-server","name":"Room server","version":"1.7.0","protocol":1,"password":true,"rooms":0,"sockets":0}
```

This check is the one thing that needs no password.

## Or with docker run

The same server as one command, handy for a quick try:

```sh
docker run -d --name mc-room-server --restart unless-stopped -p 127.0.0.1:8787:8787 -p 127.0.0.1:8788:8788 -e ADMIN_PORT=8788 -v mc-room-data:/data ghcr.io/quincarter/mc-room-server:latest
```

`docker logs mc-room-server` shows its log, with the one-time password.

A container made this way keeps its ports and variables. To change one, remove it with `docker rm -f mc-room-server` and
run the command again with the change. The volume keeps the data.

## Without Docker

From v1.10.0 on, every release also has the room server for Windows, macOS and Linux as one download that needs nothing else
installed. It is the same server with the same admin panel. Take your file from the
[latest release](https://github.com/quincarter/marvel-champions-digital-game/releases/latest):

| System | File | Start it with |
| --- | --- | --- |
| Windows (64-bit Intel or AMD) | `RoomServer-<version>-Windows-x64.zip` | `Start room server.cmd` |
| macOS (Apple silicon and Intel) | `RoomServer-<version>-macOS.tar.gz` | `Start room server.command` |
| Linux (64-bit Intel, AMD and ARM) | `RoomServer-<version>-Linux.tar.gz` | `./start-room-server` |

1. Unpack the whole file.
2. Start the server from the unpacked folder: double-click the start file on Windows and macOS, or run it in a terminal on
   Linux.
3. The window shows the password for your players, the admin panel's address and a one-time password for the panel. Go on
   with [Set it up](#set-it-up).
4. Keep the window open while people play. Closing it, or pressing Ctrl+C, stops the server.

The first time, your system may ask about it:

- **Windows** may say it protected your PC, because the start file isn't signed. Choose **More info**, then **Run anyway**.
- **macOS** may say it can't check the file. Open System Settings, then **Privacy & Security**, and choose **Open Anyway**. It
  may ask again for `node`, which runs the server.
- **The firewall** may ask about **Node.js**. Allow it on private networks, or nobody else can reach the server.

The server keeps its data in a folder of yours, not in its own. The first line in the window names it:

| System | Data folder |
| --- | --- |
| Windows | `%LOCALAPPDATA%\Marvel Champions Room Server` |
| macOS | `~/Library/Application Support/Marvel Champions Room Server` |
| Linux | `~/.local/share/marvel-champions-room-server` |

- **To update**, stop the server, unpack the new download and start that one. Your data stays.
- **To back it up**, stop the server and copy the data folder. Keep the copy private, since it holds the password.
- **To start it with the computer**, add the start file to your system's startup programs, or make a systemd user service on
  Linux.

If you lose your password for the panel, stop the server and run this in a terminal, in the server's folder. It prints a new
one-time password for `admin`:

| System | Command |
| --- | --- |
| Windows | `cmd /c "Start room server.cmd" reset-admin` |
| macOS | `"./Start room server.command" reset-admin` |
| Linux | `./start-room-server reset-admin` |

## Set it up

If the server runs on another machine, such as a NAS or a cloud machine, first run this on your own computer, with your
server's name, and leave it open. It brings the panel to your computer without putting it on the network:

```sh
ssh -L 8788:localhost:8788 your-server
```

Open `http://localhost:8788` and sign in as `admin` with the one-time password from the log, or from
the window [without Docker](#without-docker). The first sign-in takes you through the setup:

1. **Account:** your own password for the panel, at least 12 characters.
2. **Name:** what players see when they add your server, up to 40 characters.
3. **Network:** who will connect, **Friends over the internet** or **Only people on my home network**, and the address they
   use. You can fill in the address later, once you have [let players in](#let-players-in).
4. **Access:** the password players type. Keep the one the server made, or type your own.
5. **Invite:** a message with the address and the password, ready to copy and send to your friends.

After the first step you can press **Skip setup**. Everything is under **Settings** in the panel too, and changes there work
at once. Until you have chosen your own password, every start of the server prints a new one-time password, and the one
before it stops working.

## Let players in

With Docker, so far only this computer can reach the server. Where your players are decides what comes next.

### On your home network

[Without Docker](#without-docker), the server is on your network already: choose **Only people on my home network** in the
panel. It then shows up by itself in **Play online**, under **LAN games**, in the desktop and Android apps on your network.
**Use** asks for the server's password, and from then on that player's rooms are on your server. To turn this off, use **Find on
home network** under **Network** in the panel. If the computer has a firewall, let
TCP port 8787 and UDP port 47624 in.

With Docker, games can't find the server by themselves, so players type its address:

1. In the compose file, change `"127.0.0.1:8787:8787"` to `"8787:8787"`. Leave the admin panel's line as it is.
2. Run `docker compose up -d`. If the computer has a firewall, let port 8787 in. With `docker run`, make the container
   again with `-p 8787:8787`.
3. In the panel, choose **Only people on my home network** and enter the computer's address on your network with the port,
   such as `http://192.168.1.20:8787`.

Players need the **desktop app**, the **Android app**, or the website in **Chrome or Edge**, which asks to use their local
network: press **Allow**. Firefox and Safari only open secure connections, at home too.

To play together now and then, you may not need a server: the desktop app can host a [LAN game](/online/lan-games/).

### Over the internet, with HTTPS

The browser version and the phone apps need an `https://` address. A reverse proxy gives the server one. With [Caddy](https://caddyserver.com/), which gets the certificate for you, replace the
compose file with this one and put a `Caddyfile` beside it, with your own domain name:

```yaml title="docker-compose.yml"
services:
  room-server:
    image: ghcr.io/quincarter/mc-room-server:latest
    restart: unless-stopped
    ports:
      # The admin panel only. Caddy reaches the players' port by itself.
      - "127.0.0.1:8788:8788"
    environment:
      ADMIN_PORT: 8788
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

If you started with `docker run`, remove that container first with `docker rm -f mc-room-server`. To keep its data, write
the `room-data` volume at the end of the compose file like this:

```yaml
volumes:
  room-data:
    external: true
    name: mc-room-data
  caddy-data:
```

Point the domain at the machine, open ports 80 and 443, and run `docker compose up -d` again. Check
`https://rooms.example.com/health` in a browser. In the panel, choose **Friends over the internet** and enter
`https://rooms.example.com`.

Another reverse proxy or a Cloudflare Tunnel works too, as long as it passes WebSocket connections through and adds the player's
address to the `X-Forwarded-For` header. Caddy does both by itself. nginx needs these lines:

```nginx
location / {
    proxy_pass http://127.0.0.1:8787;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
}
```

[Without Docker](#without-docker), run the proxy on the same computer and have it pass connections to `localhost:8787`. Before
you start the server, set the variables `TRUST_PROXY` to `true` and `HOST` to `127.0.0.1`.

:::caution[Keep the proxy the only way in]
`TRUST_PROXY` makes the server believe the player addresses the proxy reports. If port 8787 can also be reached
directly, anyone can claim any address and get around the limits. That is why this file does not publish port 8787. If your proxy runs outside Compose, publish the port as `127.0.0.1:8787:8787`.
:::

## Choose your server in the game

1. Open **Play online** and press **Change server**. It is in **Settings › More › Room server** too.
2. Choose **Custom**, type the address, such as `rooms.example.com`, and press **Check**. Type a home address with
   `http://` in front and the port, such as `http://192.168.1.20:8787`. The game shows the server's name and version.
3. Type the **Server password** and press **Save**.

A device asks for the password once. It keeps a key the server gave it, not the password.

On Android 17 or later, the app asks to use your local network when the address leads to a computer on your Wi-Fi. Allow
it, or the phone can't reach the server from home.

**Friends can skip this with a link.** The join link you copy in the lobby names your server, and so does a game's watch
link. The game asks whether to use the server, and for its password, and then opens the room or the game. Someone who joins
with only the code chooses the server first.

A link to a server that a friend isn't using yet also makes it the one their rooms use, until they change it back on
**Play online**. Opening a watch link in a computer's browser offers the desktop app first, because a server on a home
network may only open there.

Games on your server get no **Watch live** button on Discord, so your address doesn't end up on anyone's profile.

Your server works on its own. It doesn't connect to the official server or to other people's servers. Your
rooms appear under **Live now** only for players on your server. To see the official rooms beside yours, press
**Official rooms too**: each room then has a badge, **Official** or **Self-hosted**. Joining an official room uses the
official server for that room only, and the rooms you host stay on yours.

**Official**, under **Change server**, takes you back.

## Settings

The server's name, its address and the players' password are under **Settings** in the [admin panel](#the-admin-panel).
Everything else is an environment variable: under `environment` in the compose file, or with `-e` in `docker run`.
[Without Docker](#without-docker), set it before you start the server. To
apply a change, run `docker compose up -d` again, or [make the container again](#or-with-docker-run).

| Variable | Default | What it does |
| --- | --- | --- |
| `SERVER_NAME` | set in the panel | The name the game shows for your server. |
| `SERVER_PASSWORD` | set in the panel | What players type to use your server, 8 to 128 characters ([more](#the-password)). |
| `ADMIN_PORT` | off | The admin panel's port inside the container, `8788` in the files above. |
| `TRUST_PROXY` | off | Set `true` behind your own reverse proxy (see above). |
| `ROOMS_PER_IP_PER_DAY` | `20` | Rooms one network address may create in 24 hours. |
| `ROOM_LOOKUPS_PER_IP_PER_HOUR` | `60` | Room codes one network address may look up in an hour. Joining by code is one lookup. |
| `MAX_ROOM_PARTICIPANTS` | `25` | People one room holds, watchers included. |
| `MAX_ROOM_MESSAGE_BYTES` | `65536` | The largest single room message. |
| `MAX_ROOM_LOG_BYTES` | `8388608` (8 MiB) | The largest game one table holds. |
| `SEND_BUFFER_BYTES` | `268435456` (256 MiB) | Memory for messages waiting on slow connections, all rooms together. |
| `ALLOWED_ORIGINS` | the game's sites and apps | Which web pages may use the server. Leave it alone unless you host the game too. |
| `PORT` | `8787` | The port inside the container. |
| `ADMIN_TRUST_PROXY` | off | Set `true` only if a reverse proxy of yours is the only way to the admin panel. The proxy has to pass on the browser's `Host` header, port included (Caddy does; nginx needs `proxy_set_header Host $http_host`). |

A name or password set as a variable wins over the panel's. The panel then shows it as locked and names the variable.

### The password

Every server has a password. Without it nobody can host, join, watch or list rooms on yours. The server makes one at its
first start and keeps it.

- **Choosing your own?** It needs at least 8 characters. If the internet can reach your server, take a long one, such as
  four or five words.
- **To change it**, open **Settings** in the panel. Everyone is asked for the new one, also players in the middle of a game.
  Their rooms and seats wait for them.
- **Ten wrong passwords in 15 minutes** make a network address wait before it can try again. Players who are already in
  don't notice.
- **Without the panel**, set `SERVER_PASSWORD`, or leave it out and read the one the server made in its log. In a compose
  file, write a `$` as `$$`.

### When everyone counts as one address

The server counts wrong passwords and rooms by network address. Some setups hide where a connection came from, so
everyone shares those limits: Docker Desktop on Windows and macOS, rootless Docker, and a reverse proxy without
`TRUST_PROXY`. Docker Engine on Linux shows the real addresses, and so does a proxy that sees them itself.

### Where the data is

The only volume is `/data`. It holds the open rooms (`rooms.sqlite`), the password and the key behind every player's
sign-in (`access.json`), the server's name and address (`settings.json`), and the admin panel's users (`admin.sqlite`).

### Many tables in one place

A game night, a club or a tournament usually shares one internet connection, so every player counts as the same network
address. Add these two lines to raise the limits that count by address:

```yaml
    environment:
      ROOMS_PER_IP_PER_DAY: "200"
      ROOM_LOOKUPS_PER_IP_PER_HOUR: "1000"
```

The server doesn't run tournaments or brackets itself.

## The admin panel

The panel is there when `ADMIN_PORT` is set, as in the files above. It speaks English and Spanish.

- **Overview**, **People** and **Rooms** show the open rooms, who is in them, their devices, pings and IP addresses, and how
  long the server has been running.
- **Settings** has the server's name, how players reach it, their password, and the message to send them.

If you lose your own password, this prints ([without Docker](#without-docker), use the download's own command) a new one-time password for `admin`:

```sh
docker compose exec room-server node room-server.mjs reset-admin
```

With `docker run`, it is `docker exec mc-room-server node room-server.mjs reset-admin`.

:::caution[Keep the panel off the internet]
Players never need it. To open it from another computer, use the SSH tunnel from [the setup](#set-it-up), not a wider port.
:::

## Update it

This is for Docker. The downloads have [their own way](#without-docker).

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

This is for Docker. The downloads have [their own way](#without-docker).

Rooms last only while people use them, but the password and everyone's sign-in are worth keeping. Copy the whole data
volume while the server is stopped. Run this in the folder your compose file is in:

```sh
docker compose stop room-server
docker run --rm --volumes-from "$(docker compose ps -aq room-server)" -v "${PWD}/room-backup:/backup" alpine cp -a /data/. /backup/
docker compose start room-server
```

To put the copy back, run this in the same folder. It replaces everything the server has now. On a new machine, copy
`room-backup` beside the compose file and start the server once first. If that file has `external: true`, run
`docker volume create mc-room-data` before you start it. If the copy is missing, the command stops and deletes
nothing.

```sh
docker compose stop room-server
docker run --rm --volumes-from "$(docker compose ps -aq room-server)" -v "${PWD}/room-backup:/backup" alpine sh -c "ls /backup/* && rm -rf /data/* && cp -a /backup/. /data/ && chown -R 1000:1000 /data"
docker compose start room-server
```

With `docker run`, write `--volumes-from mc-room-server` in both commands, and stop and start the server with
`docker stop mc-room-server` and `docker start mc-room-server`.

Keep the copy private, since it holds the password. A server that starts without `access.json` asks everyone for the
password again, and makes a new password if you didn't set one.

## What to know before you play on one

- **The owner can read the rooms.** Whoever runs a server can read the games played there, the chat and the online
  names. Play on a server run by someone you trust.
- **No change of host yet.** On the official server, another player takes over when the host leaves. On your own server
  the game waits for the host to come back. If the host closes the room, each player keeps the game as a single-player
  save.
- **Accounts aren't checked there.** Signing in and cloud sync stay with the official server.

## LAN games

For a game on your own network you may not need this server at all. The Windows, macOS and Linux apps can host one, with no
Docker, internet or password. See [LAN games](/online/lan-games/).

## An always-on host (planned)

Planned in [#1396](https://github.com/quincarter/marvel-champions-digital-game/issues/1396): your server runs the rules engine and hosts the game itself, so every player is just a seat and the
game goes on when anyone's phone locks. It is also what would let Civil War Competitive hide everything from everyone,
host included ([#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924)). The official server can't do this: the engine doesn't fit Cloudflare's free plan.
