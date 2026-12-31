# Status

Updated 30 December 2026.

Everything here is a bench result. Nothing has flown yet.

The [first Protos R1 schematic](protos-r1-2026-12-26.pdf) is ready for [review](https://github.com/vooon/odin-hw/issues). PCB layout comes next.

## Works

**Motors on the SG2002.** The C906 drove all four motors through a 4-in-1 ESC with DShot300 at 1 kHz. Bidirectional DShot returned thousands of valid replies per motor without an error. In a separate test the on-chip 8051 drove one motor and read its electrical RPM as the throttle changed.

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

**Flight stack:** the [odin-fc](https://github.com/vooon/odin-fc) repository is open. Its firmware skeleton for the real-time core passes its tests in the QEMU emulator and has not run on the board yet.

## Not yet

- All four motors running together on the 8051.
- An IMU read at a fixed rate, with jitter measured under load.
- The flight firmware.
- Our own board.
- A flight.

## Plan

1. Prove every interface on the bench prototype.
2. Write the flight code for the real-time core.
3. Lay out and test Protos R1 for a 2-inch-class cinewhoop in 2027.
4. An all-in-one board for 1S whoops.
