# H2O

Photorealistic water that runs in your browser: open ocean, a mountain river, a lake, a wave that curls and breaks, clear ice and an iceberg. Everything is drawn in real time with WebGPU, or with WebGL 2 where WebGPU is not available. There is no engine or rendering library underneath.

**[Run it in your browser](https://t9t9.github.io/H2O/)** · [Watch the 30-second film](https://t9t9.github.io/H2O/media/h2o.mp4) · [Download the offline version](https://t9t9.github.io/H2O/download.html) (62 MB) · [Screenshots](#screenshots)

[![A tour of the water: ocean, breaking wave, beach, river, lake, ice, iceberg, clouds, the controls and a phone](media/preview.webp)](https://t9t9.github.io/H2O/media/h2o.mp4)

## Run it

**Online:** open [t9t9.github.io/H2O](https://t9t9.github.io/H2O/). The ocean appears after about 6 MB. Every other scene downloads its own files the first time you open it. The largest is the lake, at about 35 MB, or about 13 MB on a phone.

**Phones and tablets:** open the same address. A stick, two buttons and gestures replace the keyboard, upright or on its side. H2O switches to a lighter quality level, downloads smaller textures and adjusts the drawing size to hold a steady frame rate. See [Touch controls](#touch-controls).

**Offline:**

1. Download [`index.html`](https://t9t9.github.io/H2O/download.html). The download starts by itself. It is the same file as the one in this repository.
2. Double-click it.

The downloaded file needs no server, installation or internet connection. The code, models, textures, music and water recordings are all inside the file.

**Sound:** music and water start by themselves, but browsers block sound until you interact with the page. Click anywhere or press any key once, and it begins. The water sound follows the picture. It swells as a wave breaks, grows near the rapids and turns muffled under water.

**Browser:** on a computer, use a recent version of Chrome or Edge with hardware acceleration. Firefox works too, but it runs on WebGL 2 and needs 4 to 13 seconds to prepare each scene. H2O picks a quality level from the name of your graphics card. If it runs slowly, press C and lower **Quality**.

It has been tested in Chrome, Edge and Firefox on Windows with an RTX 5090. On that machine, a 1920 × 1080 frame at Ultra quality takes 2 to 7 ms of GPU time in Chrome. The touch version has been tested only in Chrome's phone emulation on the same machine, with the features that phone chips often lack switched off. Real phones, Safari and other graphics cards have not been tested, so the speed on your phone may differ.

## The film

[`media/h2o.mp4`](https://t9t9.github.io/H2O/media/h2o.mp4) is 30 seconds long, 1920 × 1080 at 60 fps, with sound. Every shot was rendered by H2O itself, frame by frame. The phone shot uses the Light quality that phones get, and all others use Ultra. The water sound was recorded from the same scenes and mixed with the music.

| Time | Feature |
| --- | --- |
| 0:00 | Title, over the ocean at sundown |
| 0:02 | Ocean in a storm |
| 0:04 | Breaking wave, from the side |
| 0:06 | Breaking wave, inside the barrel |
| 0:08 | Split view, half under water |
| 0:09 | Beach |
| 0:11 | River |
| 0:13 | Clear shallows |
| 0:15 | Lake, with ripples from a click |
| 0:17 | Ice with frozen bubbles |
| 0:18 | Iceberg |
| 0:20 | Under water |
| 0:22 | Clouds |
| 0:23 | Moving the sun with the controls |
| 0:26 | Touch controls on a phone |
| 0:28 | Camera mode |

Music: 'Borealis' by Scott Buckley – released under CC-BY 4.0. www.scottbuckley.com.au

## Screenshots

All captured at 1920 × 1080 from H2O, or 1080 × 1920 for an upright phone. Select an image to open it at full size.

### Ocean

| | |
| --- | --- |
| [![Swell](media/screenshots/01-ocean-swell.jpg)](media/screenshots/01-ocean-swell.jpg) | [![Sundown](media/screenshots/02-ocean-sundown.jpg)](media/screenshots/02-ocean-sundown.jpg) |
| **Swell.** Wind waves and swell follow measured ocean spectra and are computed with FFTs. Ripples smaller than a pixel still scatter the light, which gives the sun its glittering path. | **Sundown.** A low sun turns the sky, the clouds and the water orange together. The colors come from simulated scattering in the atmosphere, not from a photo. |
| [![Whitecaps](media/screenshots/03-ocean-whitecaps.jpg)](media/screenshots/03-ocean-whitecaps.jpg) | [![Storm](media/screenshots/04-ocean-storm.jpg)](media/screenshots/04-ocean-storm.jpg) |
| **Whitecaps.** Waves that fold over leave foam behind. It moves and stretches with the water, then breaks up into a thin lace. | **Storm.** Wind tears spray off the crests and draws long streaks of foam. Large waves lift the camera as they pass. |

### River

| | |
| --- | --- |
| [![Rapids](media/screenshots/05-river-rapids.jpg)](media/screenshots/05-river-rapids.jpg) | [![Between boulders](media/screenshots/06-river-boulders.jpg)](media/screenshots/06-river-boulders.jpg) |
| **Rapids.** The current is simulated over the shape of the river bed. It parts around every rock, speeds up in the gaps and turns white where it drops. | **Between boulders.** Water piles up behind the rocks and falls over the edge. Sunbeams come through the trees and light the damp air above it. |
| [![Clear water](media/screenshots/07-river-clear-water.jpg)](media/screenshots/07-river-clear-water.jpg) | |
| **Clear water.** Where the river runs calm, you can see the stones on the bed. The sun draws a moving net of light on them. | |

### Lake

| | |
| --- | --- |
| [![Mirror lake](media/screenshots/08-lake-mirror.jpg)](media/screenshots/08-lake-mirror.jpg) | [![Ripples](media/screenshots/09-lake-ripples.jpg)](media/screenshots/09-lake-ripples.jpg) |
| **Mirror lake.** Still water mirrors the mountains and blurs only where a breeze touches it. The peaks are the real Teton Range, built from USGS elevation data. | **Ripples.** Click the water to drop a stone. You hear the splash, and rings spread from that spot and bend the reflection. |
| [![Clear shallows](media/screenshots/10-lake-shallows.jpg)](media/screenshots/10-lake-shallows.jpg) | [![Morning mist](media/screenshots/11-lake-mist.jpg)](media/screenshots/11-lake-mist.jpg) |
| **Clear shallows.** Near the shore the view bends as it enters the water and reaches the bottom. Farther out, the sky takes over the surface. | **Morning mist.** A thin layer of mist rests on the lake and catches the first light. |

### Breaking wave

| | |
| --- | --- |
| [![Side of the wave](media/screenshots/12-wave-side.jpg)](media/screenshots/12-wave-side.jpg) | [![Inside the barrel](media/screenshots/13-wave-barrel.jpg)](media/screenshots/13-wave-barrel.jpg) |
| **Side of the wave.** A crest that overturns cannot be drawn as a height map. Its shape was solved in advance with a fluid simulation, and H2O plays it along the crest with a delay so that the wave peels sideways. | **Inside the barrel.** The camera rides along under the falling lip. Sunlight shines through the wall of water and turns it green. |
| [![Split view](media/screenshots/14-wave-split.jpg)](media/screenshots/14-wave-split.jpg) | [![Under water](media/screenshots/15-wave-underwater.jpg)](media/screenshots/15-wave-underwater.jpg) |
| **Split view.** The lens sits in the waterline, so you see the coast above and the sea floor below at the same time. | **Under water.** Sunbeams shift with the waves overhead, and bands of light sweep across the sand. |
| [![Beach](media/screenshots/16-wave-beach.jpg)](media/screenshots/16-wave-beach.jpg) | |
| **Beach.** Broken waves run up the sand as a sheet of foam, drain back and leave it wet. The sound follows each wave. | |

### Ice

| | |
| --- | --- |
| [![Clear ice](media/screenshots/17-ice-clear.jpg)](media/screenshots/17-ice-clear.jpg) | [![Frozen bubbles](media/screenshots/18-ice-bubbles.jpg)](media/screenshots/18-ice-bubbles.jpg) |
| **Clear ice.** Cracks hang inside the ice as tilted sheets, with dark water below. Your view bends as it enters, so they shift against each other when you move. | **Frozen bubbles.** Rising gas froze layer by layer as the ice grew, leaving stacks of white discs at different depths. |
| [![Turquoise shards](media/screenshots/19-ice-shards.jpg)](media/screenshots/19-ice-shards.jpg) | |
| **Turquoise shards.** Light bends and bounces several times inside each broken block before it leaves. | |

### Iceberg

| | |
| --- | --- |
| [![Iceberg](media/screenshots/20-iceberg.jpg)](media/screenshots/20-iceberg.jpg) | [![Ice arch](media/screenshots/21-iceberg-arch.jpg)](media/screenshots/21-iceberg-arch.jpg) |
| **Iceberg.** Part of the ice stays under water and shows through the surface as a turquoise foot. | **Ice arch.** A low sun shines through the opening and lights the ice around it from behind. |
| [![Below the surface](media/screenshots/22-iceberg-below.jpg)](media/screenshots/22-iceberg-below.jpg) | |
| **Below the surface.** Sunbeams fade into the blue. The submerged ice is lit only by light that the water has already filtered. | |

### Sky

| | |
| --- | --- |
| [![Light through cloud](media/screenshots/23-sky-light-through-cloud.jpg)](media/screenshots/23-sky-light-through-cloud.jpg) | [![Above the clouds](media/screenshots/24-sky-above-clouds.jpg)](media/screenshots/24-sky-above-clouds.jpg) |
| **Light through cloud.** The clouds are volumes, not pictures. Their edges glow in front of the sun, and beams of light reach the sea through the gaps. | **Above the clouds.** Fly up through the cloud layer and look down on it, with the ocean showing in between. |

### Controls and graphics

| | |
| --- | --- |
| [![Adjust](media/screenshots/25-adjust.jpg)](media/screenshots/25-adjust.jpg) | [![Camera](media/screenshots/27-camera.jpg)](media/screenshots/27-camera.jpg) |
| **Adjust.** Drag the sun across the sky, or change the clouds, haze, wave height, foam and clarity while the scene runs. | **Camera.** Photo mode stops time. Set the lens, aperture and focus, and H2O combines 256 samples into a clean picture. It saves a PNG at up to twice the screen size. |
| [![Sound, time and rendering](media/screenshots/28-sound-and-rendering.jpg)](media/screenshots/28-sound-and-rendering.jpg) | [![Korean interface](media/screenshots/26-korean.jpg)](media/screenshots/26-korean.jpg) |
| **Sound, time and rendering.** Music and water have their own volume. Further down are the speed, the quality and the graphics API. | **English and Korean.** The interface starts in English. **KOR** and **ENG** switch the language at any time. |
| [![WebGL 2](media/screenshots/29-webgl2.jpg)](media/screenshots/29-webgl2.jpg) | |
| **WebGL 2.** The split view on the WebGL 2 backend. The shaders are written once in WGSL and translated for WebGL 2, so both backends draw the same scene. | |

### Phones and tablets

| | |
| --- | --- |
| [![Upright phone](media/screenshots/30-phone.jpg)](media/screenshots/30-phone.jpg) | [![Adjust on a phone](media/screenshots/31-phone-adjust.jpg)](media/screenshots/31-phone-adjust.jpg) |
| **Steer with your thumbs.** The stick on the left moves you, and the two buttons on the right raise and lower you. The lens widens on an upright screen so that less of the scene is cut off. | **Adjust.** The controls open as a sheet with tabs and leave the upper half of the picture free, so you see each change as you make it. |
| [![Phone on its side](media/screenshots/32-phone-landscape.jpg)](media/screenshots/32-phone-landscape.jpg) | [![Camera on a phone](media/screenshots/33-phone-camera.jpg)](media/screenshots/33-phone-camera.jpg) |
| **On its side.** Turn the phone and the controls move to the edges. They step back while you look around, and a tap brings them back. | **Camera.** The shutter sits under your thumb. Tap the picture to focus, then save the photo or share it. |

## Controls

### Keyboard and mouse

| Input | Action |
| --- | --- |
| Drag / scroll | Look around / zoom |
| W A S D | Move |
| E / Q | Rise / descend |
| Shift | Move faster |
| 1–7 | Choose a scene (see below) |
| ← → | Previous / next view |
| Click the lake | Drop a stone |
| Space | Pause and continue |
| C | Open or close Adjust |
| P | Open the camera. Click to focus, Enter to take the photo, Esc to close |
| M | Sound on or off |
| F | Full screen |
| H | Hide or show the interface |

### Touch controls

| Input | Action |
| --- | --- |
| Drag the picture | Look around |
| Left stick | Move. Pull it past its ring to go faster |
| Right buttons | Rise / descend |
| Pinch | Zoom |
| Slide the two rows at the bottom | Choose a scene or a view |
| Tap the picture | Bring the buttons back. On the lake, it also drops a stone |
| Icons at the top | Camera, Adjust, full screen, hide the interface, sound |

### Scenes and views

| Key | Scene | Views |
| --- | --- | --- |
| 1 | Ocean | Swell, Sundown, From above, Whitecaps, Storm, At the surface |
| 2 | River | Rapids, Forest river, Clear water, Between boulders, From above |
| 3 | Lake | Mirror lake, Morning mist, Clear shallows, From above |
| 4 | Breaking wave | Inside the barrel, Side of the wave, Underwater, Half submerged, Beach, Incoming whitewater, From above |
| 5 | Ice | Clear ice, Frozen bubbles, Turquoise shards, From above |
| 6 | Iceberg | Ice arch, Facing the arch, The submerged foot, Below the surface, From above |
| 7 | Sky | Fair weather, Light through cloud, Afterglow, Cloud detail, Above the clouds |

### Start with a chosen scene

Add options to the end of the address, for example [`index.html?scene=surf&view=1`](https://t9t9.github.io/H2O/?scene=surf&view=1).

| Option | Values |
| --- | --- |
| `scene` | `ocean` `river` `lake` `surf` `ice` `berg` `sky` |
| `view` | The number of the view in the list above, counted from `0` |
| `tier` | `light` `low` `medium` `high` `ultra` |
| `api` | `webgpu` `webgl2` |
| `lang` | `ko` starts in Korean |

## Known limits

- H2O has not been tried on a real phone yet. If it runs badly on yours, please [open an issue](https://github.com/t9t9/H2O/issues) with the model and browser.
- White water casts no shadow on the ground below it.
- The foot of the breaking wave sometimes shows a dark, clumped patch.
- On WebGL 2, the first visit to a scene can take a few seconds while the shaders are prepared.

## Credits

- **Music:** ['Borealis' by Scott Buckley](https://www.scottbuckley.com.au/library/borealis/), released under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). www.scottbuckley.com.au
- **Terrain:** 3DEP data courtesy of the U.S. Geological Survey.
- **Rocks, plants and ground materials:** [Poly Haven](https://polyhaven.com/) (CC0).
- **Water recordings:** [Freesound](https://freesound.org/) (CC0).
- **Typeface:** a subset of [Pretendard](https://github.com/orioncactus/pretendard) (SIL Open Font License 1.1).

[CREDITS.md](CREDITS.md) lists every asset, along with the open-source projects and papers consulted. The license notices that travel with H2O are in [licenses.txt](licenses.txt).
