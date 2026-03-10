import java.awt.Color;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;
import javax.imageio.ImageIO;

/**
 * Generates a Mandelbrot set image using configurable resolution, max iterations,
 * color palette, and output file name.
 *
 * Usage:
 *   java MandelbrotSimulator --width=1200 --height=800 --iterations=1000 --palette=fire --output=mandelbrot.png
 */
public class MandelbrotSimulator {
    private static final int DEFAULT_WIDTH = 1200;
    private static final int DEFAULT_HEIGHT = 800;
    private static final int DEFAULT_MAX_ITERATIONS = 500;
    private static final String DEFAULT_PALETTE = "classic";
    private static final String DEFAULT_OUTPUT = "mandelbrot.png";

    public static void main(String[] args) {
        Config config;
        try {
            config = Config.fromArgs(args);
        } catch (IllegalArgumentException e) {
            System.err.println(e.getMessage());
            Config.printUsageAndExit(1);
            return;
        }

        BufferedImage image = generateMandelbrot(config);

        try {
            ImageIO.write(image, "png", new File(config.outputFile));
            System.out.println("Mandelbrot image created: " + config.outputFile);
            System.out.println("Resolution: " + config.width + "x" + config.height);
            System.out.println("Iterations: " + config.maxIterations);
            System.out.println("Palette: " + config.palette);
        } catch (IOException e) {
            System.err.println("Failed to write output image: " + e.getMessage());
            System.exit(1);
        }
    }

    private static BufferedImage generateMandelbrot(Config config) {
        BufferedImage image = new BufferedImage(config.width, config.height, BufferedImage.TYPE_INT_RGB);

        double minX = -2.5;
        double maxX = 1.0;
        double minY = -1.0;
        double maxY = 1.0;

        for (int px = 0; px < config.width; px++) {
            for (int py = 0; py < config.height; py++) {
                double cRe = minX + (px / (double) config.width) * (maxX - minX);
                double cIm = minY + (py / (double) config.height) * (maxY - minY);

                int iterations = escapeTime(cRe, cIm, config.maxIterations);
                Color color = colorFromPalette(iterations, config.maxIterations, config.palette);
                image.setRGB(px, py, color.getRGB());
            }
        }

        return image;
    }

    private static int escapeTime(double cRe, double cIm, int maxIterations) {
        double zRe = 0.0;
        double zIm = 0.0;
        int iter = 0;

        while (zRe * zRe + zIm * zIm <= 4.0 && iter < maxIterations) {
            double nextRe = zRe * zRe - zIm * zIm + cRe;
            double nextIm = 2.0 * zRe * zIm + cIm;
            zRe = nextRe;
            zIm = nextIm;
            iter++;
        }

        return iter;
    }

    private static Color colorFromPalette(int iterations, int maxIterations, String palette) {
        if (iterations >= maxIterations) {
            return Color.BLACK;
        }

        double t = iterations / (double) maxIterations;

        switch (palette.toLowerCase()) {
            case "grayscale":
                int gray = (int) (255 * t);
                return new Color(gray, gray, gray);
            case "fire":
                int r = (int) (255 * Math.pow(t, 0.6));
                int g = (int) (180 * Math.pow(t, 1.2));
                int b = (int) (80 * Math.pow(t, 2.0));
                return new Color(clamp(r), clamp(g), clamp(b));
            case "ocean":
                int oceanR = (int) (40 * (1 - t));
                int oceanG = (int) (180 * t);
                int oceanB = (int) (255 * Math.sqrt(t));
                return new Color(clamp(oceanR), clamp(oceanG), clamp(oceanB));
            case "classic":
            default:
                float hue = (float) (0.95f + 10f * t);
                return Color.getHSBColor(hue, 0.7f, 1.0f);
        }
    }

    private static int clamp(int value) {
        return Math.max(0, Math.min(255, value));
    }

    private static class Config {
        final int width;
        final int height;
        final int maxIterations;
        final String palette;
        final String outputFile;

        private Config(int width, int height, int maxIterations, String palette, String outputFile) {
            this.width = width;
            this.height = height;
            this.maxIterations = maxIterations;
            this.palette = palette;
            this.outputFile = outputFile;
        }

        static Config fromArgs(String[] args) {
            int width = DEFAULT_WIDTH;
            int height = DEFAULT_HEIGHT;
            int maxIterations = DEFAULT_MAX_ITERATIONS;
            String palette = DEFAULT_PALETTE;
            String output = DEFAULT_OUTPUT;

            for (String arg : args) {
                if (arg.startsWith("--width=")) {
                    width = positiveInt(arg.substring("--width=".length()), "width");
                } else if (arg.startsWith("--height=")) {
                    height = positiveInt(arg.substring("--height=".length()), "height");
                } else if (arg.startsWith("--iterations=")) {
                    maxIterations = positiveInt(arg.substring("--iterations=".length()), "iterations");
                } else if (arg.startsWith("--palette=")) {
                    palette = arg.substring("--palette=".length());
                } else if (arg.startsWith("--output=")) {
                    output = arg.substring("--output=".length());
                } else if (arg.equals("--help") || arg.equals("-h")) {
                    printUsageAndExit(0);
                } else {
                    System.err.println("Unknown argument: " + arg);
                    printUsageAndExit(1);
                }
            }

            return new Config(width, height, maxIterations, palette, output);
        }

        private static int positiveInt(String value, String label) {
            try {
                int parsed = Integer.parseInt(value);
                if (parsed <= 0) {
                    throw new IllegalArgumentException(label + " must be > 0");
                }
                return parsed;
            } catch (NumberFormatException e) {
                throw new IllegalArgumentException("Invalid number for " + label + ": " + value);
            }
        }

        private static void printUsageAndExit(int status) {
            System.out.println("Usage: java MandelbrotSimulator [options]");
            System.out.println("  --width=<pixels>        Image width (default: " + DEFAULT_WIDTH + ")");
            System.out.println("  --height=<pixels>       Image height (default: " + DEFAULT_HEIGHT + ")");
            System.out.println("  --iterations=<count>    Max iterations (default: " + DEFAULT_MAX_ITERATIONS + ")");
            System.out.println("  --palette=<name>        classic|grayscale|fire|ocean (default: " + DEFAULT_PALETTE + ")");
            System.out.println("  --output=<file.png>     Output PNG filename (default: " + DEFAULT_OUTPUT + ")");
            System.out.println("  -h, --help              Show help");
            System.exit(status);
        }
    }
}
