import {
  ACTIVE_PRODUCT_TYPES,
  DEFAULT_GRID_SIZE,
  DELIVERY_CELL,
  MAX_ROBOTS,
} from '../constants';
import type { CellType, GridMap } from '../types';

export function emptyGrid(width: number, height: number): CellType[][] {
  return Array.from({ length: height }, () =>
    Array.from({ length: width }, () => 0 as CellType),
  );
}

/** Default 30×30 warehouse: four pick aisles, delivery band, up to four robots. */
export function createDefaultMap(
  width = DEFAULT_GRID_SIZE,
  height = DEFAULT_GRID_SIZE,
): GridMap {
  const cells = emptyGrid(width, height);
  const aisleX = [4, 10, 16, 22];

  for (let yi = 0; yi < ACTIVE_PRODUCT_TYPES.length; yi++) {
    const x = aisleX[yi];
    if (x >= width) continue;
    const shelfVal = (yi + 1) as CellType;
    for (let y = 4; y <= Math.min(21, height - 1); y++) {
      cells[y][x] = shelfVal;
    }
  }

  const delivY = Math.min(25, height - 1);
  const delivCells = [
    { x: 12, y: delivY },
    { x: 13, y: delivY },
    { x: 14, y: delivY },
    { x: 15, y: delivY },
  ];
  for (const { x, y } of delivCells) {
    if (x < width && y < height) cells[y][x] = DELIVERY_CELL;
  }
  const delivery = { x: 13, y: delivY };

  const robotRows = [6, 12, 18, 24];
  const robots = robotRows
    .filter((y) => y < height)
    .slice(0, MAX_ROBOTS)
    .map((y, id) => ({ id, x: 0, y }));

  return {
    width,
    height,
    cells,
    delivery,
    robots,
  };
}

export function createEmptyMap(width: number, height: number): GridMap {
  return {
    width,
    height,
    cells: emptyGrid(width, height),
    robots: [],
    delivery: null,
  };
}
