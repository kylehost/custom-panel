import {
    Chart as ChartJS,
    ChartData,
    ChartDataset,
    ChartOptions,
    Filler,
    LinearScale,
    LineElement,
    PointElement,
} from 'chart.js';
import { DeepPartial } from 'ts-essentials';
import { useState } from 'react';
import { deepmerge, deepmergeCustom } from 'deepmerge-ts';
import { hexToRgba } from '@/lib/helpers';
import { useStoreState } from 'easy-peasy';

ChartJS.register(LineElement, PointElement, Filler, LinearScale);

const options: ChartOptions<'line'> = {
    responsive: true,
    animation: false,
    plugins: {
        legend: { display: false },
        title: { display: false },
        tooltip: { enabled: false },
    },
    layout: {
        padding: {
            left: -8,
            bottom: -8,
        },
    },
    scales: {
        x: {
            min: 0,
            max: 19,
            type: 'linear',
            grid: {
                display: false,
                drawBorder: false,
            },
            ticks: {
                display: false,
            },
        },
        y: {
            min: 0,
            type: 'linear',
            grid: {
                display: false,
                drawBorder: false,
            },
            ticks: {
                display: false,
            },
        },
    },
    elements: {
        point: {
            radius: 0,
        },
        line: {
            tension: 0.15,
        },
    },
};

const interactiveOptions: DeepPartial<ChartOptions<'line'>> = {
    layout: {
        padding: {
            left: 0,
            bottom: 0,
        },
    },
    scales: {
        y: {
            grid: {
                display: true,
                color: '#ffffff40',
            },
            ticks: {
                display: true,
                count: 3,
                color: '#ffffff40',
            },
        },
    },
};

function useOptions(opts?: DeepPartial<ChartOptions<'line'>> | undefined): ChartOptions<'line'> {
    const interactiveGraphs = useStoreState((state) => state.themeData.data!.servers.interactiveGraphs);
    const baseOptions = interactiveGraphs ? deepmerge(options, interactiveOptions) : options;
    return deepmerge(baseOptions, opts || {}) as ChartOptions<'line'>;
}

type ChartDatasetCallback = (value: ChartDataset<'line'>, index: number) => ChartDataset<'line'>;

function getEmptyData(
    label: string,
    sets = 1,
    points = 20,
    blue500: string,
    callback?: ChartDatasetCallback | undefined
): ChartData<'line'> {
    const next = callback || ((value) => value);

    return {
        labels: Array(points)
            .fill(0)
            .map((_, index) => index),
        datasets: Array(sets)
            .fill(0)
            .map((_, index) =>
                next(
                    {
                        fill: true,
                        label,
                        data: Array(points).fill(-5),
                        // borderColor: theme('colors.blue.400'),
                        borderWidth: 0,
                        backgroundColor: hexToRgba(blue500, 0.5),
                    },
                    index
                )
            ),
    };
}

const merge = deepmergeCustom({ mergeArrays: false });

interface UseChartOptions {
    sets: number;
    points?: number;
    options?: DeepPartial<ChartOptions<'line'>> | number | undefined;
    callback?: ChartDatasetCallback | undefined;
}

function useChart(label: string, opts?: UseChartOptions, hasCustomColors = false) {
    const interactiveGraphs = useStoreState((state) => state.themeData.data!.servers.interactiveGraphs);
    const options = useOptions(
        typeof opts?.options === 'number' ? { scales: { y: { min: 0, suggestedMax: opts.options } } } : opts?.options
    );
    const dataPoints = opts?.points || 20;
    const blue500 = useStoreState((state) => state.themeData.data!.colors.blue[500]);
    const blue300 = useStoreState((state) => state.themeData.data!.colors.blue[300]);
    const [data, setData] = useState(getEmptyData(label, opts?.sets || 1, dataPoints, blue500, opts?.callback));

    const push = (items: number | null | (number | null)[]) =>
        setData((state) =>
            merge(state, {
                datasets: (Array.isArray(items) ? items : [items]).map((item, index) => ({
                    ...state.datasets[index],
                    data: state.datasets[index].data
                        .slice(1)
                        .concat(typeof item === 'number' ? Number(item.toFixed(2)) : item),
                    backgroundColor: hasCustomColors ? state.datasets[index].backgroundColor : hexToRgba(blue500, 0.5),
                    borderColor: interactiveGraphs
                        ? hasCustomColors
                            ? state.datasets[index].borderColor
                            : hexToRgba(blue300, 0.5)
                        : undefined,
                    borderWidth: interactiveGraphs ? 2 : 0,
                })),
            })
        );

    const clear = () =>
        setData((state) =>
            merge(state, {
                datasets: state.datasets.map((value) => ({
                    ...value,
                    data: Array(dataPoints).fill(-5),
                })),
            })
        );

    return { props: { data, options }, push, clear };
}

function useChartTickLabel(label: string, max: number, tickLabel: string, roundTo?: number) {
    return useChart(label, {
        sets: 1,
        options: {
            scales: {
                y: {
                    suggestedMax: max,
                    ticks: {
                        callback(value) {
                            return `${roundTo ? Number(value).toFixed(roundTo) : value}${tickLabel}`;
                        },
                    },
                },
            },
        },
    });
}

export { useChart, useChartTickLabel, useOptions, getEmptyData };
