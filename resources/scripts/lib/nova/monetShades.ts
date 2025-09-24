import { camToInt, linearized } from '@/lib/nova/cam';
import { intToHex, intToRgb } from '@/lib/nova/helpers';

const MIDDLE_LSTAR = 49.6;

const of = (hue: number, chroma: number): number[] => {
    const shades: number[] = [];

    shades[0] = camToInt(hue, Math.min(40, chroma), 99);
    shades[1] = camToInt(hue, Math.min(40, chroma), 99);

    for (let i = 2; i < 12; i++) {
        const lStar = i === 6 ? MIDDLE_LSTAR : 100 - 10 * (i - 1);
        shades[i] = camToInt(hue, chroma, lStar);
    }

    return shades;
};

export const getHueFromRgb = (r: number, g: number, b: number) => {
    const cmin = Math.min(r, g, b),
        cmax = Math.max(r, g, b),
        delta = cmax - cmin;

    let h = 0;

    if (delta === 0) return 0;
    else if (cmax === r) {
        h = ((g - b) / delta) % 6;
    } else if (cmax === g) {
        h = (b - r) / delta + 2;
    } else {
        h = (r - g) / delta + 4;
    }

    h = Math.round(h * 60);
    if (h < 0) h += 360;

    return h;
};

const getHue = (rgb: number) => getHueFromRgb(...(intToRgb(rgb).map(linearized) as [number, number, number]));

export const getShades = (rgb: number, chroma = 4) => of(getHue(rgb), chroma).map(intToHex);
