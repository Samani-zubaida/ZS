import { PORTFOLIO_IDENTITY } from "./portfolio";

export type LonLat = readonly [lon: number, lat: number];

export interface ContinentOutline {
  id: string;
  name: string;
  points: readonly LonLat[];
}

export const MUMBAI_COORDS = {
  lat: PORTFOLIO_IDENTITY.location.lat,
  lon: PORTFOLIO_IDENTITY.location.lon,
};

/**
 * Simplified geographic continent and major landmass outlines ([longitude, latitude])
 * tuned for crisp, lightweight cartographic rendering in both 3D Three.js and 2D SVG.
 */
export const CONTINENT_OUTLINES: readonly ContinentOutline[] = [
  {
    id: "north-america",
    name: "North America",
    points: [
      [-168, 65],
      [-160, 71],
      [-140, 70],
      [-125, 71],
      [-110, 70],
      [-95, 73],
      [-82, 69],
      [-78, 62],
      [-64, 60],
      [-55, 52],
      [-60, 46],
      [-67, 45],
      [-70, 42],
      [-75, 35],
      [-81, 31],
      [-80, 25],
      [-83, 29],
      [-90, 29],
      [-97, 26],
      [-96, 19],
      [-90, 21],
      [-87, 21],
      [-88, 16],
      [-83, 14],
      [-84, 10],
      [-79, 9],
      [-83, 8],
      [-86, 11],
      [-92, 15],
      [-105, 20],
      [-110, 24],
      [-114, 31],
      [-117, 32],
      [-122, 37],
      [-124, 42],
      [-124, 48],
      [-130, 54],
      [-138, 59],
      [-150, 60],
      [-162, 55],
      [-166, 60],
      [-168, 65],
    ],
  },
  {
    id: "greenland",
    name: "Greenland",
    points: [
      [-52, 60],
      [-43, 60],
      [-34, 68],
      [-20, 74],
      [-18, 81],
      [-35, 83],
      [-55, 82],
      [-70, 77],
      [-56, 70],
      [-52, 60],
    ],
  },
  {
    id: "south-america",
    name: "South America",
    points: [
      [-79, 9],
      [-75, 11],
      [-70, 12],
      [-62, 10],
      [-52, 4],
      [-48, 0],
      [-35, -6],
      [-38, -13],
      [-41, -22],
      [-48, -26],
      [-53, -34],
      [-58, -38],
      [-65, -43],
      [-67, -50],
      [-68, -55],
      [-74, -53],
      [-74, -44],
      [-72, -35],
      [-71, -24],
      [-70, -18],
      [-77, -12],
      [-81, -5],
      [-80, 2],
      [-78, 7],
      [-79, 9],
    ],
  },
  {
    id: "europe",
    name: "Europe",
    points: [
      [-9, 37],
      [-9, 43],
      [-2, 43],
      [-4, 48],
      [2, 51],
      [8, 54],
      [9, 57],
      [5, 60],
      [11, 64],
      [18, 69],
      [28, 71],
      [35, 69],
      [42, 66],
      [58, 69],
      [60, 62],
      [56, 54],
      [48, 46],
      [39, 47],
      [36, 45],
      [29, 41],
      [26, 40],
      [23, 37],
      [19, 40],
      [14, 45],
      [16, 40],
      [12, 42],
      [9, 44],
      [4, 43],
      [0, 39],
      [-5, 36],
      [-9, 37],
    ],
  },
  {
    id: "uk-ireland",
    name: "British Isles",
    points: [
      [-6, 50],
      [-5, 55],
      [-6, 58],
      [-2, 58],
      [1, 53],
      [1, 51],
      [-6, 50],
    ],
  },
  {
    id: "africa",
    name: "Africa",
    points: [
      [-6, 36],
      [10, 37],
      [15, 32],
      [25, 32],
      [33, 31],
      [39, 21],
      [43, 12],
      [51, 12],
      [49, 4],
      [41, -2],
      [40, -11],
      [35, -18],
      [33, -26],
      [28, -33],
      [18, -35],
      [15, -26],
      [12, -16],
      [12, -6],
      [9, 4],
      [2, 6],
      [-8, 5],
      [-15, 11],
      [-17, 15],
      [-16, 22],
      [-10, 30],
      [-6, 36],
    ],
  },
  {
    id: "madagascar",
    name: "Madagascar",
    points: [
      [49, -12],
      [50, -18],
      [47, -25],
      [44, -24],
      [45, -16],
      [49, -12],
    ],
  },
  {
    id: "asia",
    name: "Asia",
    points: [
      [27, 41],
      [36, 37],
      [35, 31],
      [36, 26],
      [43, 13],
      [52, 16],
      [59, 22],
      [56, 26],
      [50, 29],
      [56, 27],
      [62, 25],
      [68, 24],
      [69, 23],
      [72.6, 21.4],
      [72.9, 19.1],
      [74.2, 15.0],
      [76.4, 9.8],
      [77.6, 8.1],
      [79.8, 10.5],
      [80.3, 13.4],
      [83.4, 17.8],
      [87.0, 20.8],
      [90.5, 22.0],
      [92.5, 20.5],
      [94.5, 16.2],
      [98.5, 14.0],
      [100.5, 8.0],
      [103.8, 1.3],
      [104.5, 5.0],
      [102.0, 12.0],
      [105.0, 9.0],
      [109.0, 13.0],
      [107.0, 21.0],
      [114.0, 22.3],
      [120.5, 25.0],
      [122.0, 31.0],
      [120.0, 35.0],
      [124.0, 40.0],
      [127.0, 35.0],
      [129.0, 38.0],
      [135.0, 44.0],
      [141.0, 52.0],
      [155.0, 60.0],
      [162.0, 55.0],
      [165.0, 61.0],
      [178.0, 66.0],
      [170.0, 70.0],
      [140.0, 73.0],
      [105.0, 77.0],
      [75.0, 73.0],
      [60.0, 69.0],
      [58.0, 60.0],
      [54.0, 51.0],
      [48.0, 46.0],
      [41.0, 42.0],
      [27, 41],
    ],
  },
  {
    id: "japan",
    name: "Japan",
    points: [
      [131, 32],
      [136, 34],
      [140, 36],
      [142, 41],
      [145, 44],
      [140, 43],
      [137, 37],
      [130, 34],
      [131, 32],
    ],
  },
  {
    id: "indonesia-sumatra-java",
    name: "Maritime Southeast Asia",
    points: [
      [96, 5],
      [104, -1],
      [106, -6],
      [114, -8],
      [108, -7],
      [100, 1],
      [96, 5],
    ],
  },
  {
    id: "australia",
    name: "Australia",
    points: [
      [114, -22],
      [122, -17],
      [130, -12],
      [136, -12],
      [137, -15],
      [142, -11],
      [146, -18],
      [153, -26],
      [151, -34],
      [147, -38],
      [140, -38],
      [135, -34],
      [128, -32],
      [121, -34],
      [115, -34],
      [113, -26],
      [114, -22],
    ],
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    points: [
      [173, -35],
      [178, -38],
      [172, -44],
      [167, -46],
      [171, -41],
      [173, -35],
    ],
  },
  {
    id: "antarctica",
    name: "Antarctica",
    points: [
      [-180, -74],
      [-140, -73],
      [-100, -72],
      [-62, -64],
      [-55, -72],
      [-20, -71],
      [20, -69],
      [65, -68],
      [110, -67],
      [155, -70],
      [180, -74],
      [180, -89],
      [-180, -89],
      [-180, -74],
    ],
  },
];

const DEG_TO_RAD = Math.PI / 180;

/**
 * Converts geographic coordinates (degrees) to right-handed 3D Cartesian coordinates
 * on a sphere of given radius. Prime Meridian faces +Z, 90°E faces +X, North Pole is +Y.
 */
export function latLonToVector3Tuple(
  lat: number,
  lon: number,
  radius: number
): [number, number, number] {
  const latRad = lat * DEG_TO_RAD;
  const lonRad = lon * DEG_TO_RAD;
  const cosLat = Math.cos(latRad);

  return [
    radius * cosLat * Math.sin(lonRad),
    radius * Math.sin(latRad),
    radius * cosLat * Math.cos(lonRad),
  ];
}

/**
 * Projects a geographic point orthographically onto a 2D circle centered on (centerLat, centerLon).
 * Returns null if the point is on the far hemisphere.
 */
export function projectOrthographic(
  lat: number,
  lon: number,
  centerLat: number,
  centerLon: number,
  radius: number,
  cx: number,
  cy: number
): { x: number; y: number; visible: boolean } {
  const phi = lat * DEG_TO_RAD;
  const lam = lon * DEG_TO_RAD;
  const phi0 = centerLat * DEG_TO_RAD;
  const lam0 = centerLon * DEG_TO_RAD;

  const cosC =
    Math.sin(phi0) * Math.sin(phi) +
    Math.cos(phi0) * Math.cos(phi) * Math.cos(lam - lam0);

  const x = cx + radius * Math.cos(phi) * Math.sin(lam - lam0);
  const y =
    cy -
    radius *
      (Math.cos(phi0) * Math.sin(phi) -
        Math.sin(phi0) * Math.cos(phi) * Math.cos(lam - lam0));

  return { x, y, visible: cosC >= 0 };
}
