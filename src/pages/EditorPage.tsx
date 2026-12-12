import { useRef } from 'react';
import { GridCanvas } from '../components/GridCanvas';
import { usePlanner } from '../context/PlannerContext';
import { useCanvasSize } from '../hooks/useCanvasSize';

export function EditorPage() {
  const { map, handleCellClick } = usePlanner();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasSize = useCanvasSize({
    max: 900,
    min: 160,
    containerRef,
    gridWidth: map.width,
    gridHeight: map.height,
  });

  return (
    <div className="page editor-page" ref={containerRef}>
      <GridCanvas
        map={map}
        size={canvasSize}
        onCellClick={handleCellClick}
        className="grid-canvas--responsive"
      />
    </div>
  );
}
