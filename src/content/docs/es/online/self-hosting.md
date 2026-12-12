---
title: Tu propio servidor de salas
description: Aloja tú mismo las salas en línea del juego con Docker - un archivo de Compose, docker run, HTTPS, la contraseña, opciones, actualizaciones y cuántas salas admite un servidor. Además, el plan para las partidas en red local.
sidebar:
  order: 3
---

Las salas en línea funcionan en el servidor oficial del juego mientras no elijas otro. Puedes ejecutar ese mismo servidor
por tu cuenta, en un servidor doméstico, un NAS, una Raspberry Pi o una pequeña máquina en la nube, y jugar ahí con tu
grupo.

- **Un servidor aloja muchas salas a la vez**, cada una con su código, sus jugadores, sus espectadores y su chat.
- **Solo las salas pasan a tu servidor**: crearlas, unirse, ver partidas y **En vivo**. La sincronización en la nube, el
  envío de datos, las estadísticas globales y los enlaces de repeticiones siguen en el servidor oficial.
- **Solo entra quien tiene su contraseña**, para crear salas, unirse o ver partidas.
- El modo en solitario y sin conexión nunca depende de ningún servidor.

Necesitas Docker y, para que entren amigos desde fuera de ese ordenador, un nombre de dominio.

## La imagen

Cada versión del juego a partir de la v1.7.0 publica una imagen de Docker. Es gratis y no necesitas una cuenta para
descargarla. La misma imagen está en dos sitios, así que usa el que prefieras:

| Registro | Imagen |
| --- | --- |
| Registro de contenedores de GitHub (GHCR) | `ghcr.io/quincarter/mc-room-server` |
| Docker Hub | `lquincarter/mc-room-server` |

Los ejemplos de esta página usan GHCR. Para Docker Hub, cambia solo el nombre de la imagen. Las etiquetas son las mismas
en los dos:

| Etiqueta | Qué obtienes |
| --- | --- |
| `latest` | La versión completa más reciente del juego. |
| `1.7.0` (una versión del juego, sin la `v`) | El servidor creado a partir de esa versión. Nunca cambia a otra. |

Funciona en equipos Intel y AMD de 64 bits y en ARM de 64 bits, como una Raspberry Pi 4 o 5 con un sistema de 64 bits.

## Iniciarlo con Docker Compose

Es la forma que recomendamos: tus opciones quedan en un archivo y actualizar es un solo comando. Guarda esto como
`docker-compose.yml`:

```yaml
services:
  room-server:
    image: ghcr.io/quincarter/mc-room-server:latest
    restart: unless-stopped
    ports:
      - "127.0.0.1:8787:8787"
    environment:
      SERVER_NAME: "Mi servidor de salas"
      # Lo que escriben los jugadores para usar el servidor, de 8 a 128 caracteres. Si no la pones, el servidor crea una.
      # SERVER_PASSWORD: ""
    volumes:
      - room-data:/data

volumes:
  room-data:
```

Inícialo y comprueba que responde:

```sh
docker compose up -d
curl http://localhost:8787/health
```

La respuesta muestra el nombre del servidor, su versión y cuántas salas y conexiones tiene:

```json
{"ok":true,"server":"mc-room-server","name":"Mi servidor de salas","version":"1.7.0","protocol":1,"password":true,"rooms":0,"sockets":0}
```

Esta comprobación es lo único que no pide contraseña. Para todo lo demás, los jugadores necesitan la que creó el servidor
la primera vez que arrancó. `docker compose logs room-server` la muestra, o [elige la tuya](#la-contraseña).

De momento solo llega al servidor este ordenador. El [paso siguiente](#abrirlo-a-los-jugadores-con-https) lo abre a los
jugadores.

## O con docker run

El mismo servidor en un solo comando, útil para una prueba rápida:

```sh
docker run -d --name mc-room-server --restart unless-stopped \
  -p 127.0.0.1:8787:8787 \
  -e SERVER_NAME="Mi servidor de salas" \
  -v mc-room-data:/data \
  ghcr.io/quincarter/mc-room-server:latest
```

`docker logs mc-room-server` muestra la contraseña que creó. Para elegir la tuya, añade `-e SERVER_PASSWORD="..."`.

## Abrirlo a los jugadores con HTTPS

La versión web y las apps de móvil solo abren conexiones seguras, así que los jugadores necesitan una dirección
`https://`. Un proxy inverso se la da al servidor. Con [Caddy](https://caddyserver.com/), que consigue el certificado por
ti, cambia el archivo de Compose por este y pon a su lado un `Caddyfile` con tu propio dominio:

```yaml title="docker-compose.yml"
services:
  room-server:
    image: ghcr.io/quincarter/mc-room-server:latest
    restart: unless-stopped
    environment:
      SERVER_NAME: "Mi servidor de salas"
      # Lo que escriben los jugadores para usar el servidor, de 8 a 128 caracteres. Si no la pones, el servidor crea una.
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
salas.ejemplo.com {
  reverse_proxy room-server:8787
}
```

Apunta el dominio a la máquina, abre los puertos 80 y 443 y vuelve a ejecutar `docker compose up -d`. Comprueba
`https://salas.ejemplo.com/health` en un navegador.

Otro proxy inverso o un túnel de Cloudflare también sirven, siempre que dejen pasar las conexiones WebSocket.

:::caution[Que el proxy sea la única entrada]
Con `TRUST_PROXY`, el servidor se fía de las direcciones de los jugadores que le indica el proxy. Si también se puede
llegar directamente al puerto 8787, cualquiera puede hacerse pasar por otra dirección y saltarse los límites. Por eso el
servidor de salas no publica ningún puerto en este archivo. Si tu proxy funciona fuera de Compose, publica el puerto
como `127.0.0.1:8787:8787`.
:::

## Elegir tu servidor en el juego

1. Abre **Jugar en línea** y pulsa **Cambiar servidor**. También está en **Opciones › Más › Servidor de salas**.
2. Elige **Personalizado**, escribe la dirección, por ejemplo `salas.ejemplo.com`, y pulsa **Comprobar**. El juego muestra
   el nombre y la versión del servidor.
3. Escribe la **Contraseña del servidor** y pulsa **Guardar**.

Cada dispositivo pide la contraseña una sola vez. Guarda una clave que le da el servidor, no la contraseña.

**Tus amigos pueden ahorrárselo con un enlace.** El enlace que copias en la sala de espera dice cuál es tu servidor, así
que el juego les pide la contraseña y los lleva a la sala. Quien se une solo con el código elige antes el servidor.

Tu servidor funciona por su cuenta. No se conecta al servidor oficial ni a los servidores de otras personas. Tus salas
aparecen en **En vivo** solo para quienes usan tu servidor. Para ver las oficiales junto a las tuyas, pulsa **Ver también
las oficiales**: cada sala lleva entonces una etiqueta, **Oficial** o **Autoalojado**. Al unirte a una sala oficial usas
el servidor oficial solo para esa sala, y las que tú creas siguen en el tuyo.

**Oficial**, en **Cambiar servidor**, te devuelve al servidor oficial.

## Opciones del servidor

Ponlas en `environment`, en el archivo de Compose, o con `-e` en `docker run`.

| Variable | Por defecto | Qué hace |
| --- | --- | --- |
| `SERVER_NAME` | `Room server` | El nombre que el juego muestra para tu servidor. |
| `SERVER_PASSWORD` | la crea el servidor | Lo que escriben los jugadores para usar tu servidor, de 8 a 128 caracteres ([más](#la-contraseña)). |
| `TRUST_PROXY` | desactivado | Pon `true` detrás de tu propio proxy inverso (ver arriba). |
| `ROOMS_PER_IP_PER_DAY` | `20` | Salas que puede crear una dirección de red en 24 horas. |
| `ROOM_LOOKUPS_PER_IP_PER_HOUR` | `60` | Códigos de sala que puede consultar una dirección de red en una hora. Unirse con un código es una consulta. |
| `MAX_ROOM_PARTICIPANTS` | `25` | Personas que caben en una sala, espectadores incluidos. |
| `MAX_ROOM_MESSAGE_BYTES` | `65536` | El mensaje de sala más grande. |
| `MAX_ROOM_LOG_BYTES` | `8388608` (8 MiB) | La partida más grande que guarda una mesa. |
| `SEND_BUFFER_BYTES` | `268435456` (256 MiB) | Memoria para los mensajes que esperan a conexiones lentas, entre todas las salas. |
| `ALLOWED_ORIGINS` | los sitios y apps del juego | Qué páginas web pueden usar el servidor. No lo cambies salvo que también alojes el juego. |
| `PORT` | `8787` | El puerto dentro del contenedor. |
| `ADMIN_PORT` | desactivado | Pon `8788` para abrir el [panel de administración](#ver-quién-está-conectado). |
| `ADMIN_TRUST_PROXY` | desactivado | Pon `true` solo si un proxy inverso tuyo es la única entrada al panel de administración. |

### Ponle nombre a tu servidor

`SERVER_NAME` es el nombre que ven los jugadores cuando añaden tu servidor, hasta 40 caracteres:

```yaml
    environment:
      SERVER_NAME: "Viernes de juegos"
```

Vuelve a ejecutar `docker compose up -d` para aplicar un cambio.

### La contraseña

Todos los servidores tienen una contraseña. Sin ella nadie puede crear salas en el tuyo, unirse, ver partidas ni ver la
lista.

- **Si no pones `SERVER_PASSWORD`**, el servidor crea una la primera vez que arranca, la guarda y la muestra en el
  registro: `docker compose logs room-server`.
- **¿Eliges la tuya?** Si se puede llegar a tu servidor desde internet, que sea larga, por ejemplo cuatro o cinco
  palabras. En un archivo de Compose, escribe `$` como `$$`.
- **Para cambiarla**, cambia `SERVER_PASSWORD` y ejecuta `docker compose up -d`. A todos se les pide la nueva, también a
  quienes están en plena partida. Sus salas y asientos los esperan.
- **Diez contraseñas incorrectas en 15 minutos** hacen esperar a una dirección de red antes de volver a probar. Quienes
  ya están dentro no lo notan.

### Cuando todos cuentan como una sola dirección

El servidor cuenta las contraseñas incorrectas y las salas por dirección de red. Algunas instalaciones ocultan de dónde
viene una conexión, y entonces todos comparten esos límites: Docker Desktop en Windows y macOS, Docker sin root y un
proxy inverso sin `TRUST_PROXY`. Docker Engine en Linux muestra las direcciones reales, igual que un proxy que las ve él
mismo.

### Dónde están los datos

El único volumen es `/data`. Contiene las salas abiertas (`rooms.sqlite`), la contraseña y la clave con la que entran los
jugadores (`access.json`) y los usuarios del panel de administración (`admin.sqlite`).

### Muchas mesas en un mismo lugar

Una noche de juegos, un club o un torneo suelen compartir una sola conexión a internet, así que todos los jugadores
cuentan como la misma dirección de red. Sube los dos límites que cuentan por dirección:

```yaml
    environment:
      SERVER_NAME: "Viernes de juegos"
      TRUST_PROXY: "true"
      ROOMS_PER_IP_PER_DAY: "200"
      ROOM_LOOKUPS_PER_IP_PER_HOUR: "1000"
```

El servidor no organiza torneos ni eliminatorias.

## Ver quién está conectado

El servidor tiene un panel de administración que muestra las salas abiertas, quién está en ellas, sus dispositivos, su
ping y sus direcciones IP, y cuánto tiempo lleva en marcha el servidor. Está apagado hasta que le das un puerto. Añade
estas líneas a tu archivo de Compose y deja como está el puerto de los jugadores:

```yaml
services:
  room-server:
    environment:
      ADMIN_PORT: 8788
    ports:
      - "127.0.0.1:8788:8788"
```

Ejecuta `docker compose up -d` y abre `http://localhost:8788` en ese ordenador. El usuario es `admin`. El primer arranque
muestra en el registro una contraseña de un solo uso (`docker compose logs room-server`), y el panel te pide que la
cambies. Si la pierdes, esto crea otra:

```sh
docker compose exec room-server node room-server.mjs reset-admin
```

:::caution[No pongas el panel en internet]
Los jugadores nunca lo necesitan. Para abrirlo desde otro ordenador, usa una VPN o un túnel SSH:
`ssh -L 8788:localhost:8788 tu-servidor`.
:::

## Actualizarlo

```sh
docker compose pull
docker compose up -d
```

Las salas abiertas siguen abiertas: los jugadores se reconectan cuando vuelve el servidor.

Todos los jugadores de una sala necesitan la versión del juego del anfitrión. Si tu grupo actualiza a la vez, `latest`
sirve. Si no, usa como etiqueta la versión de tu grupo (`mc-room-server:1.7.0`) y cámbiala cuando actualicéis todos. El
juego te avisa si la versión del servidor no es la tuya.

Con `docker run`, descarga la imagen nueva, elimina el contenedor anterior con `docker rm -f mc-room-server` y repite el
mismo comando. El volumen conserva las salas.

## Hacer una copia

Las salas duran solo mientras alguien las usa, pero conviene guardar la contraseña y el acceso de los jugadores. Copia
todo el volumen de datos con el servidor parado. `<proyecto>` es el nombre de la carpeta donde está tu archivo de Compose
(`docker volume ls` lo muestra):

```sh
docker compose stop room-server
docker run --rm -v <proyecto>_room-data:/data -v "$PWD/room-backup":/backup alpine cp -a /data/. /backup/
docker compose start room-server
```

Guarda la copia en privado, porque contiene la contraseña. Un servidor que arranca sin `access.json` vuelve a pedir la
contraseña a todos, y crea una nueva si no pusiste ninguna.

## Qué saber antes de jugar en uno

- **El dueño puede leer las salas.** Quien ejecuta un servidor puede leer las partidas que se juegan en él, el chat y los
  nombres en línea. Juega en el servidor de alguien de confianza.
- **Aún sin cambio de anfitrión.** En el servidor oficial, otro jugador toma el papel de anfitrión cuando este se va. En
  tu servidor, la partida espera a que vuelva. Si el anfitrión cierra la sala, cada jugador conserva la partida como
  partida en solitario.
- **Ahí no se comprueban cuentas.** Iniciar sesión y la sincronización en la nube siguen en el servidor oficial.

## Partidas en red local (previsto)

Previsto en [#956](https://github.com/quincarter/marvel-champions-digital-game/issues/956) (en inglés): las apps de Windows, macOS y Linux ejecutan este mismo servidor en el ordenador del
anfitrión, para que los amigos de la misma red jueguen sin internet.

- Las apps de escritorio alojan partidas en red local y las encuentran solas. Android las encuentra y se une.
- Las versiones web e iOS se unen escribiendo la dirección donde la plataforma lo permite. Los navegadores no pueden
  descubrir dispositivos de la red, y una página segura no puede abrir una conexión simple a una dirección local, así que
  al principio esto es limitado.
- Si el anfitrión se va, la sala se va con él, y cada jugador conserva su copia como partida en solitario.

## Un anfitrión siempre encendido (previsto)

Previsto en [#1396](https://github.com/quincarter/marvel-champions-digital-game/issues/1396) (en inglés): tu servidor ejecuta el motor de reglas y es el anfitrión de la partida, así que todos
los jugadores son asientos y la partida sigue aunque se bloquee el teléfono de alguien. También es lo que permitiría que
Civil War competitivo lo oculte todo a todos, anfitrión incluido ([#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924)). El servidor oficial no puede hacerlo: el
motor no cabe en el plan gratuito de Cloudflare.
