export const rgbToInt = (r: number, g: number, b: number) => (r << 16) | (g << 8) | b;
export const intToRgb = (rgb: number): [number, number, number] => [rgb >> 16, (rgb >> 8) & 0xff, rgb & 0xff];

export const hexToRgb = (hex: string): [number, number, number] => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) throw new Error('Invalid hex string provided.');
    return [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)];
};

export const hexToInt = (hex: string) => rgbToInt(...hexToRgb(hex));
export const intToHex = (rgb: number) => `#${rgb.toString(16).padStart(6, '0')}`;
