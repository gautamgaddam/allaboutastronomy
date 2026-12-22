# Astronomy atlas design and data notes

## Reading and observing

The Home, Galaxy Map and Anatomy headers share a theme preference stored locally under `aaa-theme`. The implementation follows the [Carbon Design System approach to colour roles and layered surfaces](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview). The palette and components are local. In light mode the instrument, telescope and Moon retain a dark surround so faint stars, sky annotations and orbital paths keep their contrast. Night vision remains a separate observing option.

The atlas index accepts feature names as well as titles. The first six stops form the short guided route. The longer route separates Neptune and Pluto and adds a dedicated motion study. Models of inaccessible interiors use schematic radii. Only the Sun and Earth depth probes map distances to physical layers. The extra worlds use illustrative shader surfaces. For stellar diagrams, the sample distributions illustrate the relationships in the [Gaia account of stellar evolution](https://www.esa.int/articles/about-us/directorates/science/gaia/gaia-reveals-the-past-and-future-of-the-sun).

## What a location means

- Sky hemisphere positions use J2000 equatorial angles from the local bright-star catalogue. The compact file in src/anatomy/bright.json keeps right ascension, declination and magnitude below 3.6. The full credits and limitations are in public/data/DATA-CREDITS.txt.
- The atlas reports directions from the centre of Earth. The observing map uses the selected observer. Nearby objects, especially the Moon, can appear displaced between these two views.
- The planetary clock starts on page load. A shared day offset is relative to the new visit. The [Astronomy Engine](https://github.com/cosinekitty/astronomy) positions are calculated estimates. In linear mode the scene uses 36 AU per unit. Overview retains the direction while assigning a compressed radius. The orbit guides are circular approximations.
- The [NASA Solar System overview](https://science.nasa.gov/solar-system/solar-system-facts/) supplies the rounded speed and period of the Sun around the Milky Way. The [Planck solar dipole](https://www.aanda.org/articles/aa/pdf/2020/09/aa33880-18.pdf#page=6) supplies the velocity relative to the cosmic microwave background. The red and blue hemispheres illustrate the sign of the temperature change. No absolute position is inferred.
- In the expansion exercise group separations scale uniformly. Internal separations stay fixed by design. This illustrates the distinction between expansion on large scales and local gravitational binding. The model makes no forecast about the time taken to double the scale.
