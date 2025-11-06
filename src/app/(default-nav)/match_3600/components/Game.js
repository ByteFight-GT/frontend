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
  TRAPDOOR_HIGHLIGHTED: 8,
};

// CS3600 Sprite constants
const PX_PER_SPRITE = 72;
const PX_PER_TILE = 60;
const TILES_PER_SIDE = 8;
const BOARD_BORDER_PX = 3;
const BOARD_IMAGE_PX = 246;
const SPRITE_RENDERING_SCALE = 1;
const BOARD_RENDERING_SCALE = 2;
const BOARD_FILE = "/board_scaled.png";
const SPRITESHEET_FILE = "/spritesheet_scaled_2.png";

const SPRITESHEET_INDEX = {
  trapdoor_light: { x: 0, y: 0 },
  trapdoor_dark: { x: 1, y: 0 },
  egg_white: { x: 0, y: 1 },
  egg_black: { x: 1, y: 1 },
  turd_white: { x: 0, y: 2 },
  turd_black: { x: 1, y: 2 },
  trapdoor_highlight_light: { x: 0, y: 3 },
  trapdoor_highlight_dark: { x: 0, y: 3 },
  chicken_oslo_white: { x: 2, y: 0 },
  chicken_oslo_black: { x: 3, y: 0 },
  chicken_derek_white: { x: 2, y: 1 },
  chicken_derek_black: { x: 3, y: 1 },
  chicken_gumbo_white: { x: 2, y: 2 },
  chicken_gumbo_black: { x: 3, y: 2 },
  chicken_jockey_white: { x: 2, y: 3 },
  chicken_jockey_black: { x: 3, y: 3 },
  chicken_nugget_white: { x: 2, y: 4 },
  chicken_nugget_black: { x: 3, y: 4 },
};

function getLocOnSpritesheet(name) {
  return SPRITESHEET_INDEX[name];
}

export default function Game({
  currentMatchStateIndex,
  matchStates,
  playerASkin = "chicken_oslo",
  playerBSkin = "chicken_oslo",
}) {
  const boardCanvasRef = useRef(null);
  const spriteCanvasRef = useRef(null);
  const [spritesheetLoaded, setSpritesheetLoaded] = useState(false);
  const [boardImageLoaded, setBoardImageLoaded] = useState(false);
  const spritesheetRef = useRef(null);
  const boardImageRef = useRef(null);

  const CANVAS_SIZE_PX = BOARD_IMAGE_PX * BOARD_RENDERING_SCALE;

  // Load sprites and board
  useEffect(() => {
    const spritesheet = new Image();
    const boardImage = new Image();

    spritesheet.src = SPRITESHEET_FILE;
    boardImage.src = BOARD_FILE;

    spritesheet.onload = () => {
      spritesheetRef.current = spritesheet;
      setSpritesheetLoaded(true);
    };

    boardImage.onload = () => {
      boardImageRef.current = boardImage;
      setBoardImageLoaded(true);
    };

    spritesheet.onerror = () => console.error("Failed to load spritesheet");
    boardImage.onerror = () => console.error("Failed to load board image");
  }, []);

  // Draw the game
  useEffect(() => {
    const boardCanvas = boardCanvasRef.current;
    const spriteCanvas = spriteCanvasRef.current;

    if (
      !boardCanvas ||
      !spriteCanvas ||
      !spritesheetLoaded ||
      !boardImageLoaded
    ) {
      return;
    }

    const boardCtx = boardCanvas.getContext("2d");
    const spriteCtx = spriteCanvas.getContext("2d");

    if (!boardCtx || !spriteCtx) {
      return;
    }

    // Disable smoothing for pixel art
    boardCtx.imageSmoothingEnabled = false;
    spriteCtx.imageSmoothingEnabled = false;

    // Set canvas size
    boardCanvas.width = CANVAS_SIZE_PX;
    boardCanvas.height = CANVAS_SIZE_PX;
    spriteCanvas.width = CANVAS_SIZE_PX;
    spriteCanvas.height = CANVAS_SIZE_PX;

    // Clear sprite canvas
    spriteCtx.clearRect(0, 0, CANVAS_SIZE_PX, CANVAS_SIZE_PX);

    // Draw board background
    boardCtx.drawImage(
      boardImageRef.current,
      0,
      0,
      boardImageRef.current.width,
      boardImageRef.current.height,
      0,
      0,
      CANVAS_SIZE_PX,
      CANVAS_SIZE_PX
    );

    // Helper function to blit a sprite centered on a tile
    const blitSpriteCenteredAt = (spriteName, tileX, tileY, dx = 0, dy = 0) => {
      if (!spritesheetRef.current) return;

      const { x, y } = getLocOnSpritesheet(spriteName);
      const boardBorderOffset = BOARD_BORDER_PX * BOARD_RENDERING_SCALE;
      const tlx =
        boardBorderOffset +
        tileX * PX_PER_TILE * SPRITE_RENDERING_SCALE -
        (SPRITE_RENDERING_SCALE * (PX_PER_SPRITE - PX_PER_TILE)) / 2 +
        dx;
      const tly =
        boardBorderOffset +
        tileY * PX_PER_TILE * SPRITE_RENDERING_SCALE -
        (SPRITE_RENDERING_SCALE * (PX_PER_SPRITE - PX_PER_TILE)) / 2 +
        dy;

      spriteCtx.drawImage(
        spritesheetRef.current,
        x * PX_PER_SPRITE,
        y * PX_PER_SPRITE,
        PX_PER_SPRITE,
        PX_PER_SPRITE,
        tlx,
        tly,
        PX_PER_SPRITE * SPRITE_RENDERING_SCALE,
        PX_PER_SPRITE * SPRITE_RENDERING_SCALE
      );
    };

    if (matchStates && matchStates[currentMatchStateIndex]) {
      const currentState = matchStates[currentMatchStateIndex];
      const mapState = currentState.map_state;

      const gridSizeWidth = 8;
      const gridSizeHeight = 8;

      // Helper function to determine if a tile is light or dark
      const isLightTile = (x, y) => (x + y) % 2 === 0;

      // Draw game elements layer by layer
      for (let y = 0; y < gridSizeHeight; y++) {
        for (let x = 0; x < gridSizeWidth; x++) {
          const cellValue = mapState[y][x];
          const isLight = isLightTile(x, y);

          switch (cellValue) {
            case GridValues.TRAPDOOR:
              blitSpriteCenteredAt(
                isLight ? "trapdoor_light" : "trapdoor_dark",
                x,
                y
              );
              break;
            case GridValues.TRAPDOOR_HIGHLIGHTED:
              blitSpriteCenteredAt(
                isLight
                  ? "trapdoor_highlight_light"
                  : "trapdoor_highlight_dark",
                x,
                y
              );
              break;
            case GridValues.TURD_A:
              blitSpriteCenteredAt("turd_white", x, y);
              break;
            case GridValues.TURD_B:
              blitSpriteCenteredAt("turd_black", x, y);
              break;
            case GridValues.EGG_A:
              blitSpriteCenteredAt("egg_white", x, y);
              break;
            case GridValues.EGG_B:
              blitSpriteCenteredAt("egg_black", x, y);
              break;
            case GridValues.PLAYER_A:
              blitSpriteCenteredAt(`${playerASkin}_white`, x, y, 0, -4);
              break;
            case GridValues.PLAYER_B:
              blitSpriteCenteredAt(`${playerBSkin}_black`, x, y, 0, -4);
              break;
          }
        }
      }
    }
  }, [
    matchStates,
    currentMatchStateIndex,
    spritesheetLoaded,
    boardImageLoaded,
    CANVAS_SIZE_PX,
    playerASkin,
    playerBSkin,
  ]);

  return (
    <div className="flex justify-center items-center bg-gray-100 min-w-screen">
      <div
        style={{
          width: CANVAS_SIZE_PX,
          height: CANVAS_SIZE_PX,
          position: "relative",
        }}
      >
        <canvas
          ref={boardCanvasRef}
          className="absolute"
          style={{ imageRendering: "pixelated" }}
        />
        <canvas
          ref={spriteCanvasRef}
          className="absolute"
          style={{ imageRendering: "pixelated" }}
        />
      </div>
    </div>
  );
}
