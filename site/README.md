<title>Odin flight controller</title>

# Odin

<big>An experimental quadcopter flight controller built on a single Linux chip.</big>

One system-on-chip does everything: a real-time core flies the aircraft, and Linux on the main core handles the cameras, the neural network accelerator and the video link. There is no separate microcontroller on the board.

> [!NOTE]
> This is a hobby project at the bench stage. Nothing has flown yet. See [Status](status.md) for what works today.

## Why

A small drone with onboard vision usually carries two computers: a microcontroller flight controller and a Linux companion board. Odin puts both jobs into one chip, with a tinywhoop-sized board as the goal:

- flight control that stays real-time while Linux is busy, and keeps flying if Linux crashes;
- cameras, optical flow and neural networks next to the control loop, without a link between two boards;
- digital FPV video from the chip's own hardware encoder.

## How the work is split

| Where | What runs there |
| --- | --- |
| Real-time core (RISC-V C906, FreeRTOS) | IMU, control loop, CRSF receiver input, DShot motor output, failsafe, supervision of Linux |
| Linux (Cortex-A53) | Cameras and image processing, H.264/H.265 encoding, neural networks, video link, logs, parameters, configuration and updates |
| Between them | Typed messages with code generated for both sides, in the manner of uORB |

The rule behind the split: no reboot in mid-flight. If Linux fails, the real-time core keeps flying, as an ordinary flight controller would.

## Hardware

- **Chip:** Sophgo SG2002. A Cortex-A53 main core, a C906 RISC-V core for real-time work, 256 MB of RAM in the package, a 1 TOPS neural accelerator, a hardware H.264/H.265 encoder and MIPI camera inputs, in a QFN-88 package.
- **Now:** a Milk-V Duo 256M module on a printed bench fixture, with an ExpressLRS receiver, an MPU-6500 IMU, a BMP280 barometer and an external 4-in-1 ESC.
- **Next:** our own four-layer board for a 2-inch-class cinewhoop.
- **Later:** an all-in-one board with ESCs for 65 and 75 mm 1S whoops.

## Software

- [odin-os](https://github.com/vooon/odin-os) is the system the flight stack runs in. It is built with Buildroot and has a read-only root, A/B update slots and updates through a web page over USB.
- It runs mainline U-Boot and mainline Linux 7.3, with Sophgo's video drivers ported in [odin-osdrv](https://github.com/vooon/odin-osdrv).
- The flight stack, `odin-fc`, is not started yet. The plan is to port [Flix](https://github.com/okalachev/flix) to the real-time core.

## Author

Odin is made by [Vladimir Ermakov](https://vehq.ru/), the author of MAVROS.
