import {
  useLayoutEffect,
  useState,
  type RefObject,
} from 'react';

type Options = {
  max?: number;
  min?: number;
  /** Extra horizontal padding subtracted from viewport width (window fallback). */
  pad?: number;
  /**
   * When set, size from this element's client box (width and height)
   * so the canvas always fits the visible area.
   */
  containerRef?: RefObject<HTMLElement | null>;
  /**
   * Grid dimensions. With a container, the returned size is the longest
   * canvas side that still fits the box at the map aspect ratio.
   */
  gridWidth?: number;
  gridHeight?: number;
};

/**
 * Pixel length of the canvas's longer side, clamped to at most `max`.
 * Prefers measuring `containerRef`; falls back to window width/height.
 * Never grows past the measured box (screen fit wins over `min`).
 */
export function useCanvasSize({
  max = 500,
  min = 260,
  pad = 32,
  containerRef,
  gridWidth,
  gridHeight,
}: Options = {}): number {
  const [size, setSize] = useState(() => Math.min(max, min));

  useLayoutEffect(() => {
    const computeFromBox = (boxW: number, boxH: number) => {
      const gw = Math.max(1, gridWidth ?? 1);
      const gh = Math.max(1, gridHeight ?? 1);
      const cell = Math.max(
        1,
        Math.floor(Math.min(boxW / gw, boxH / gh)),
      );
      const fitted = cell * Math.max(gw, gh);
      // Fit first: only apply min when the box is large enough.
      if (fitted < min) return Math.max(1, Math.min(max, fitted));
      return Math.min(max, fitted);
    };

    const updateFromWindow = () => {
      const w = window.innerWidth;
      const h =
        window.visualViewport?.height ?? window.innerHeight;
      const isStacked = w <= 900;
      const horizontalPad = isStacked ? pad : pad + 316;
      const verticalPad = isStacked ? pad + 120 : pad + 72;
      setSize(
        computeFromBox(
          Math.max(0, w - horizontalPad),
          Math.max(0, h - verticalPad),
        ),
      );
    };

    const el = containerRef?.current ?? null;

    const updateFromContainer = () => {
      const node = containerRef?.current;
      if (!node) {
        updateFromWindow();
        return;
      }
      const { clientWidth, clientHeight } = node;
      if (clientWidth <= 0 || clientHeight <= 0) {
        updateFromWindow();
        return;
      }
      setSize(computeFromBox(clientWidth, clientHeight));
    };

    if (!el) {
      updateFromWindow();
      window.addEventListener('resize', updateFromWindow);
      window.addEventListener('orientationchange', updateFromWindow);
      window.visualViewport?.addEventListener('resize', updateFromWindow);
      return () => {
        window.removeEventListener('resize', updateFromWindow);
        window.removeEventListener('orientationchange', updateFromWindow);
        window.visualViewport?.removeEventListener(
          'resize',
          updateFromWindow,
        );
      };
    }

    updateFromContainer();
    const ro = new ResizeObserver(updateFromContainer);
    ro.observe(el);
    window.addEventListener('resize', updateFromContainer);
    window.visualViewport?.addEventListener('resize', updateFromContainer);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateFromContainer);
      window.visualViewport?.removeEventListener(
        'resize',
        updateFromContainer,
      );
    };
  }, [max, min, pad, containerRef, gridWidth, gridHeight]);

  return size;
}
