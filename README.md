# Mandelbrot Simulator (Java)

This repository now includes a Java program that simulates and renders the **Mandelbrot set** to a PNG image.

## Features
- Configurable **resolution** (`--width`, `--height`)
- Configurable **iteration count** (`--iterations`)
- Configurable **color palette** (`--palette`)
- Configurable **output file name** (`--output`)

## Build
```bash
javac MandelbrotSimulator.java
```

## Run
```bash
java MandelbrotSimulator --width=1280 --height=720 --iterations=1000 --palette=fire --output=mandelbrot.png
```

## Supported palettes
- `classic`
- `grayscale`
- `fire`
- `ocean`

## Help
```bash
java MandelbrotSimulator --help
```
