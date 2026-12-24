# Colexe

Colexe is a browser-based photo mosaic maker for Xiaomi Mi Portable Photo Printer.

## Features
- Upload JPG, PNG, or WebP images.
- Choose the desired poster dimensions in centimeters.
- Automatically calculate the number of photo tiles from the selected paper dimensions.
- Preview the numbered tile grid.
- Export a multi-page PDF or individual JPEG tiles.
- Image processing runs locally in the browser.

## Run
Open `index.html` in a modern browser. PDF export loads jsPDF from a CDN, so an internet connection is needed for that feature.

## Printer defaults
The initial profile uses 50 × 76 mm photo paper, with editable dimensions. Confirm the exact printer model and its printable area before relying on physical-size accuracy. Borderless printing and actual output dimensions can vary by printer/app settings.

## Print tips
Print the PDF at 100% / actual size, with page scaling disabled. Verify the first sheet's dimensions before printing the full set.
