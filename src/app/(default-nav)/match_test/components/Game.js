"use client";

import { useEffect, useRef, useState } from "react";

const GridValues = {
  EMPTY: 0,
  PLAYER_A: 1,
  PLAYER_B: 2,
  TRAPDOOR: 3,
  TURD_A: 4,
  TURD_B: 5,
  EGG_A: 6,
  EGG_B: 7,
};

export default function Game({ currentMatchStateIndex, matchStates }) {
  const canvasRef = useRef(null);
  const cellSize = 50;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const drawTile = (x, y, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
    };

    if (matchStates && matchStates[currentMatchStateIndex]) {
      const currentState = matchStates[currentMatchStateIndex];
      const mapState = currentState.map_state;

      const gridSizeWidth = 8;
      const gridSizeHeight = 8;
      const width = gridSizeWidth * cellSize;
      const height = gridSizeHeight * cellSize;

      canvas.width = width;
      canvas.height = height;

      const drawChicken = (x, y, color) => {
        const centerX = x * cellSize + cellSize / 2;
        const centerY = y * cellSize + cellSize / 2;
        const radius = cellSize / 3;

        // Draw chicken body
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();

        // Draw chicken head
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(
          centerX + radius * 0.3,
          centerY - radius * 0.3,
          radius * 0.4,
          0,
          Math.PI * 2
        );
        ctx.fill();

        // Draw beak
        ctx.fillStyle = "orange";
        ctx.beginPath();
        ctx.moveTo(centerX + radius * 0.6, centerY - radius * 0.3);
        ctx.lineTo(centerX + radius * 0.8, centerY - radius * 0.2);
        ctx.lineTo(centerX + radius * 0.6, centerY - radius * 0.1);
        ctx.closePath();
        ctx.fill();

        // Draw eyes
        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(
          centerX + radius * 0.4,
          centerY - radius * 0.4,
          2,
          0,
          Math.PI * 2
        );
        ctx.fill();
      };

      const drawTrapdoor = (x, y) => {
        const padding = 4;
        const left = x * cellSize + padding;
        const top = y * cellSize + padding;
        const width = cellSize - 2 * padding;
        const height = cellSize - 2 * padding;

        ctx.fillStyle = "#8B4513"; // Brown color for trapdoor
        ctx.fillRect(left, top, width, height);

        // Draw trapdoor lines
        ctx.strokeStyle = "#654321";
        ctx.lineWidth = 2;
        ctx.strokeRect(left, top, width, height);

        // Draw diagonal lines to show it's a trapdoor
        ctx.beginPath();
        ctx.moveTo(left, top);
        ctx.lineTo(left + width, top + height);
        ctx.moveTo(left + width, top);
        ctx.lineTo(left, top + height);
        ctx.stroke();
      };

      const drawEgg = (x, y, color) => {
        const centerX = x * cellSize + cellSize / 2;
        const centerY = y * cellSize + cellSize / 2;
        const radius = cellSize / 4;

        // Draw egg outline with player color tint
        ctx.fillStyle = color === "green" ? "#C4E8C0" : "#B0C4E8"; // Light tint
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, radius, radius * 1.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw egg inner with player color tint
        ctx.fillStyle = color === "green" ? "#90EE90" : "#87CEEB"; // Medium tint
        ctx.beginPath();
        ctx.ellipse(
          centerX,
          centerY,
          radius * 0.8,
          radius * 1,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        // Draw highlights
        ctx.fillStyle = "#FFF";
        ctx.beginPath();
        ctx.arc(
          centerX - radius * 0.3,
          centerY - radius * 0.3,
          radius * 0.3,
          0,
          Math.PI * 2
        );
        ctx.fill();
      };

      const drawTurd = (x, y, color) => {
        const centerX = x * cellSize + cellSize / 2;
        const centerY = y * cellSize + cellSize / 2;
        const size = cellSize / 3;

        // Draw turd (brown blob) with slight color variation
        const baseColor = color === "green" ? "#8B6F4D" : "#8B5F4D"; // Slightly different browns
        ctx.fillStyle = baseColor;
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, size * 1.2, size, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw turd shadow
        ctx.fillStyle = "#654321"; // Dark brown
        ctx.beginPath();
        ctx.ellipse(
          centerX,
          centerY + size * 0.3,
          size * 1.2,
          size * 0.6,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        // Draw small circles for texture
        ctx.fillStyle = "#A0522D";
        for (let i = 0; i < 3; i++) {
          const offsetX = (Math.random() - 0.5) * size;
          const offsetY = (Math.random() - 0.5) * size;
          ctx.beginPath();
          ctx.arc(centerX + offsetX, centerY + offsetY, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      const drawCell = (x, y) => {
        if (x >= 0 && x < gridSizeWidth && y >= 0 && y < gridSizeHeight) {
          switch (mapState[y][x]) {
            case GridValues.TRAPDOOR:
              drawTrapdoor(x, y);
              break;
            case GridValues.TURD_A:
              drawTurd(x, y, "green");
              break;
            case GridValues.TURD_B:
              drawTurd(x, y, "blue");
              break;
            case GridValues.EGG_A:
              drawEgg(x, y, "green");
              break;
            case GridValues.EGG_B:
              drawEgg(x, y, "blue");
              break;
            case GridValues.PLAYER_A:
              drawChicken(x, y, "green");
              break;
            case GridValues.PLAYER_B:
              drawChicken(x, y, "blue");
              break;
          }
        }
      };

      // Draw checkered board pattern
      for (let x = 0; x < gridSizeWidth; x++) {
        for (let y = 0; y < gridSizeHeight; y++) {
          if ((x + y) % 2 === 0) {
            drawTile(x, y, "#f0d9b5"); // Light squares
          } else {
            drawTile(x, y, "#b58863"); // Dark squares
          }
        }
      }

      // Draw game elements
      for (let x = 0; x < gridSizeWidth; x++) {
        for (let y = 0; y < gridSizeHeight; y++) {
          drawCell(x, y);
        }
      }
    } else {
      // Default 8x8 checkered board when no data
      canvas.width = 8 * cellSize;
      canvas.height = 8 * cellSize;

      for (let x = 0; x < 8; x++) {
        for (let y = 0; y < 8; y++) {
          if ((x + y) % 2 === 0) {
            drawTile(x, y, "#f0d9b5"); // Light squares
          } else {
            drawTile(x, y, "#b58863"); // Dark squares
          }
        }
      }
    }
  }, [matchStates, currentMatchStateIndex]);

  return (
    <div className="flex justify-center items-center bg-gray-100 min-w-screen">
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        className="border border-gray-300 bg-white"
      />
    </div>
  );
}
