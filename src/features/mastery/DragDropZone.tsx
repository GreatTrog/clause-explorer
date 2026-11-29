import React, { useEffect, useRef, useState } from 'react';
import type { DragDropQuestion, GrammarCategory } from '../../data/masteryQuestions';
import { getClauseDisplayName } from '../../types';

interface DragDropZoneProps {
  question: DragDropQuestion;
  onComplete: (isSuccess: boolean) => void;
}

export const DragDropZone: React.FC<DragDropZoneProps> = ({ question, onComplete }) => {
  // Store items that have been placed: { [itemId]: zoneType }
  const [placedItems, setPlacedItems] = useState<Record<string, GrammarCategory>>({});
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const allPlaced = question.items.every(item => placedItems[item.id]);
  useEffect(() => () => clearTimeout(feedbackTimer.current), []);

  const placeItem = (id: string, zone: GrammarCategory) => {
    if (allPlaced || feedbackTimer.current !== undefined || !question.items.some(item => item.id === id)) return;

    const next = { ...placedItems, [id]: zone };
    setPlacedItems(next);
    setSelectedItemId(null);
    if (question.items.every(item => next[item.id])) {
      feedbackTimer.current = setTimeout(() => onComplete(question.items.every(item => next[item.id] === item.category)), 500);
    }
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Necessary to allow dropping
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, zone: GrammarCategory) => {
    e.preventDefault();
    placeItem(e.dataTransfer.getData('text/plain'), zone);
  };

  return (
    <div className="drag-drop-game">
      <p className="sort-help">Drag each item, or select it and choose where to place it.</p>
      <div className="items-pool">
        {question.items.map(item => {
          if (placedItems[item.id]) return null; // Hide if placed
          return (
            <button
              type="button"
              key={item.id}
              className="draggable-item"
              draggable
              onDragStart={(e) => handleDragStart(e, item.id)}
              onClick={() => setSelectedItemId(item.id)}
              aria-pressed={selectedItemId === item.id}
            >
              {item.text}
            </button>
          );
        })}
        {allPlaced && <div className="placeholder">All sorted!</div>}
      </div>

      <div className="zones-container">
        {question.zones.map(zone => (
          <div
            key={zone}
            className="drop-zone"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, zone)}
          >
            <h3>{getClauseDisplayName(zone)}</h3>
            {selectedItemId && (
              <button type="button" className="place-item" onClick={() => placeItem(selectedItemId, zone)}>
                Place in {getClauseDisplayName(zone)}
              </button>
            )}
            <div className="zone-items">
              {question.items.filter(i => placedItems[i.id] === zone).map(item => (
                <button
                  type="button"
                  key={item.id}
                  className="draggable-item placed"
                  disabled={allPlaced}
                  draggable={!allPlaced}
                  onDragStart={(e) => handleDragStart(e, item.id)}
                  onClick={() => setSelectedItemId(item.id)}
                  aria-pressed={selectedItemId === item.id}
                >
                  {item.text}
                </button>
              ))}
              {question.items.filter(i => placedItems[i.id] === zone).length === 0 && (
                <div className="drop-hint">Drop here</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .drag-drop-game {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .sort-help {
          margin: 0;
          text-align: center;
        }

        .items-pool {
          background: white;
          padding: 1rem;
          border-radius: var(--radius-md);
          min-height: 80px;
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          justify-content: center;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);
        }

        .draggable-item {
          background: white;
          border: 2px solid var(--color-primary);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-sm);
          font-weight: bold;
          box-shadow: var(--shadow-sm);
          cursor: grab;
          user-select: none;
        }
        
        .draggable-item:active {
            cursor: grabbing;
        }

        .draggable-item[aria-pressed="true"] {
            outline: 2px solid var(--color-primary);
        }

        .place-item {
            background: var(--color-primary);
            color: white;
            border-radius: var(--radius-sm);
            padding: 0.4rem 0.65rem;
            margin-bottom: 0.75rem;
        }

        .draggable-item.placed {
            border-style: solid; /* Keep solid look when placed */
            background: #EFF6FF;
            border-color: #BFDBFE;
        }

        .zones-container {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: center;
        }

        .drop-zone {
          flex: 1 1 9rem;
          min-width: 0;
          background: var(--color-background);
          border: 2px dashed #9CA3AF;
          border-radius: var(--radius-md);
          padding: 1rem;
          min-height: 250px;
          text-align: center;
          transition: background 0.2s;
        }

        .drop-zone:hover {
             /* Maybe highlight on drag over? native :hover works nicely here too */
        }

        .drop-zone h3 {
          font-size: 1rem;
          color: var(--color-text-muted);
          text-transform: uppercase;
          pointer-events: none;
        }

        .zone-items {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-top: 1rem;
          min-height: 100px; /* Ensure drop target area is big enough */
        }

        .drop-hint {
          font-size: 0.8rem;
          color: var(--color-text-muted);
          opacity: 0.5;
          margin-top: 2rem;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
};
