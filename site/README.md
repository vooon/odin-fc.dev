<title>Odin flight controller</title>

# Odin

<big>An experimental quadcopter flight controller built on a single Linux chip.</big>

One system-on-chip does everything: a real-time core flies the aircraft, and Linux on the main core handles the cameras, the neural network accelerator and the video link. There is no separate microcontroller on the board.

> [!NOTE]
> This is a hobby project at the bench stage. Nothing has flown yet. See [Status](status.md) for what works today.

## Can you review the first schematic?

[Odin Protos R1 schematic (PDF, 11 sheets)](protos-r1-2026-12-26.pdf) · [KiCad 10 sources and design notes](https://github.com/vooon/odin-hw)

Before I lay out the first board, I'd appreciate a second pair of eyes. Even one sheet helps. I'm especially interested in power sequencing (sheets 3–5), whether the SD card loses power on reset (6), and the 1.8 V signal that selects the USB port (7).

Please [open an issue on GitHub](https://github.com/vooon/odin-hw/issues/new) with the sheet, component, pin and what you think could go wrong. A data sheet page helps. Footprints and some supplier codes are still missing.

## Why

A small drone with onboard vision usually carries two computers: a microcontroller flight controller and a Linux companion board. Odin puts both jobs into one chip, with a tinywhoop-sized board as the goal:

- flight control that stays real-time while Linux is busy, and keeps flying if Linux crashes;
- cameras, optical flow and neural networks next to the control loop, without a link between two boards;
- digital FPV video from the chip's own hardware encoder.

## How the work is split

| Where | What runs there |
| --- | --- |
| Real-time core (RISC-V C906, FreeRTOS) | IMU, control loop, CRSF receiver input, failsafe, supervision of Linux |
| On-chip 8051 | DShot motor commands and speed feedback (one motor tested so far on this core) |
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
- [odin-fc](https://github.com/vooon/odin-fc) is the flight stack, just started. It has a FreeRTOS firmware skeleton for the real-time core and the DShot program for the on-chip 8051; it does not fly yet. The flight code will be our own, based on the ideas and simplicity of [Flix](https://github.com/okalachev/flix), with libraries structured as in ArduPilot and messaging like PX4's uORB.

## Author

Odin is made by [Vladimir Ermakov](https://vehq.ru/), the author of MAVROS.
