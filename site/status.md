# Status

Updated 9 December 2026.

Everything here is a bench result. Nothing has flown yet.

## Works

**Linux side**, on the Milk-V Duo 256M (SG2002):

- Our own system image boots on the Cortex-A53 with mainline Linux 7.3.
- Camera to a 1080p H.265 stream over RTSP at 30 frames per second. H.264 and JPEG encoding work too.
- A face detector on the neural accelerator takes 9.7 ms per frame.
- Updates through the board's web page, into the inactive A/B slot.

**Real-time core**, measured on the Milk-V Duo (CV1800B), the smaller chip of the same family. To be repeated on the SG2002:

| Question | Result |
| --- | --- |
| Is the small core real-time next to a loaded Linux? | Timer interrupt within 4.4 µs of schedule with camera, encoder and memory load running |
| What if Linux crashes? | The small core keeps running |
| Linux to real-time core messaging | 37 µs median round trip |
| DShot motor output | DShot150, 300 and 600 by GPIO timing, all frames decoded on a logic analyser |
| IMU over SPI | A 15-byte read takes 13.6 µs at 10.4 MHz |
| Serial ports | No errors up to 1.56 Mbaud |

**Prototype wiring**, checked from Linux: CRSF from the ExpressLRS receiver at 1562500 baud with telemetry back to the radio, and the MPU-6500 and BMP280 on SPI.

## Not yet

- Our firmware on the SG2002's real-time core.
- An IMU read at a fixed rate, with jitter measured under load.
- Bidirectional DShot and a real ESC.
- The flight firmware.
- Our own board.
- A flight.

## Plan

1. Prove every interface on the bench prototype.
2. Port the flight code to the real-time core.
3. Design our own board for a 2-inch-class cinewhoop, in 2027.
4. An all-in-one board for 1S whoops.
