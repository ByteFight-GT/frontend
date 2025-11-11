"use client";

import { useEffect, useRef, useState } from "react";
import './renderer.css';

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
  TRAPDOOR_HIGHLIGHTED: 8,
};

// CS3600 Sprite constants
export const PX_PER_TILE = 20;
export const PX_PER_SPRITE = 24;
export const TILES_PER_SIDE = 8;
export const BOARD_BORDER_PX = 1;
export const BOARD_IMAGE_PX = 82;
export const SPRITE_RENDERING_SCALE = 3;
export const BOARD_RENDERING_SCALE = 6;
export const BOARD_FILE = "/game-assets/2025_3600/board.png";
export const SPRITESHEET_FILE = "/game-assets/2025_3600/spritesheet.png";

const SPRITESHEET_INDEX = {
  trapdoor_light: { x: 0, y: 0 },
  trapdoor_dark: { x: 1, y: 0 },
  egg_white: { x: 0, y: 1 },
  egg_black: { x: 1, y: 1 },
  turd_white: { x: 0, y: 2 },
  turd_black: { x: 1, y: 2 },
  trapdoor_highlight_light: { x: 0, y: 3 },
  trapdoor_highlight_dark: { x: 0, y: 3 },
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
  const [isFlashing, setIsFlashing] = useState(false);
  const [flashingChicken, setFlashingChicken] = useState(null); // 'A' or 'B'
  const [flashState, setFlashState] = useState(false); // true = white, false = normal
  const flashIntervalRef = useRef(null);
  const previousTrapdoorActivatedRef = useRef(false);
  const previousMatchStateIndexRef = useRef(null);
  const flashStartTimeRef = useRef(null); // Track when the flash started
  const [isFlashing, setIsFlashing] = useState(false);
  const [flashingChicken, setFlashingChicken] = useState(null); // 'A' or 'B'
  const [flashState, setFlashState] = useState(false); // true = white, false = normal
  const flashIntervalRef = useRef(null);
  const previousTrapdoorActivatedRef = useRef(false);
  const previousMatchStateIndexRef = useRef(null);
  const flashStartTimeRef = useRef(null); // Track when the flash started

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

  // Handle trapdoor activation flashing
  useEffect(() => {
    // Reset previous trapdoor state when moving to a new state (for detection only)
    if (previousMatchStateIndexRef.current !== currentMatchStateIndex) {
      previousTrapdoorActivatedRef.current = false;
      previousMatchStateIndexRef.current = currentMatchStateIndex;
    }

    if (matchStates && matchStates[currentMatchStateIndex]) {
      const currentState = matchStates[currentMatchStateIndex];
      const gameState = currentState.game_state;

      const trapdoorActivated = gameState && gameState.trapdoor_activated;
      const wasActivated = previousTrapdoorActivatedRef.current;

      // Only start flash animation when trapdoor_activated changes from false to true
      if (trapdoorActivated && !wasActivated) {
        // Determine which chicken just played
        // If a_to_play is true, A is about to play, so B just played
        // If a_to_play is false, B is about to play, so A just played
        const chickenThatJustPlayed = gameState.a_to_play ? "A" : "B";

        // Clear any existing interval (only if starting a new flash)
        if (flashIntervalRef.current) {
          clearInterval(flashIntervalRef.current);
          flashIntervalRef.current = null;
        }

        // Start flashing animation
        setIsFlashing(true);
        setFlashingChicken(chickenThatJustPlayed);
        setFlashState(true); // Start with white
        flashStartTimeRef.current = Date.now(); // Track when flash started

        // Flash every 100ms for 1 second (10 flashes)
        let flashCount = 0;
        const intervalId = setInterval(() => {
          // Check if this interval is still valid (not cleared)
          if (flashIntervalRef.current !== intervalId) {
            return;
          }

          setFlashState((prev) => !prev);
          flashCount++;

          if (flashCount >= 5) {
            // Stop flashing after 1 second
            clearInterval(flashIntervalRef.current);
            flashIntervalRef.current = null;
            setIsFlashing(false);
            setFlashingChicken(null);
            setFlashState(false); // Ensure we end in normal state
            flashStartTimeRef.current = null;
          }
        }, 100);
        flashIntervalRef.current = intervalId;
      }

      // Update the previous state (only for detection, don't stop flash)
      previousTrapdoorActivatedRef.current = trapdoorActivated;
    }
  }, [matchStates, currentMatchStateIndex]);

  // Separate cleanup effect that only runs on unmount
  useEffect(() => {
    return () => {
      // Only cleanup on actual unmount
      if (flashIntervalRef.current) {
        clearInterval(flashIntervalRef.current);
        flashIntervalRef.current = null;
      }
    };
  }, []); // Empty dependency array means this only runs on mount/unmount

  // Handle trapdoor activation flashing
  useEffect(() => {
    // Reset previous trapdoor state when moving to a new state (for detection only)
    if (previousMatchStateIndexRef.current !== currentMatchStateIndex) {
      previousTrapdoorActivatedRef.current = false;
      previousMatchStateIndexRef.current = currentMatchStateIndex;
    }

    if (matchStates && matchStates[currentMatchStateIndex]) {
      const currentState = matchStates[currentMatchStateIndex];
      const gameState = currentState.game_state;

      const trapdoorActivated = gameState && gameState.trapdoor_activated;
      const wasActivated = previousTrapdoorActivatedRef.current;

      // Only start flash animation when trapdoor_activated changes from false to true
      if (trapdoorActivated && !wasActivated) {
        // Determine which chicken just played
        // If a_to_play is true, A is about to play, so B just played
        // If a_to_play is false, B is about to play, so A just played
        const chickenThatJustPlayed = gameState.a_to_play ? "A" : "B";

        // Clear any existing interval (only if starting a new flash)
        if (flashIntervalRef.current) {
          clearInterval(flashIntervalRef.current);
          flashIntervalRef.current = null;
        }

        // Start flashing animation
        setIsFlashing(true);
        setFlashingChicken(chickenThatJustPlayed);
        setFlashState(true); // Start with white
        flashStartTimeRef.current = Date.now(); // Track when flash started

        // Flash every 100ms for 1 second (10 flashes)
        let flashCount = 0;
        const intervalId = setInterval(() => {
          // Check if this interval is still valid (not cleared)
          if (flashIntervalRef.current !== intervalId) {
            return;
          }

          setFlashState((prev) => !prev);
          flashCount++;

          if (flashCount >= 5) {
            // Stop flashing after 1 second
            clearInterval(flashIntervalRef.current);
            flashIntervalRef.current = null;
            setIsFlashing(false);
            setFlashingChicken(null);
            setFlashState(false); // Ensure we end in normal state
            flashStartTimeRef.current = null;
          }
        }, 100);
        flashIntervalRef.current = intervalId;
      }

      // Update the previous state (only for detection, don't stop flash)
      previousTrapdoorActivatedRef.current = trapdoorActivated;
    }
  }, [matchStates, currentMatchStateIndex]);

  // Separate cleanup effect that only runs on unmount
  useEffect(() => {
    return () => {
      // Only cleanup on actual unmount
      if (flashIntervalRef.current) {
        clearInterval(flashIntervalRef.current);
        flashIntervalRef.current = null;
      }
    };
  }, []); // Empty dependency array means this only runs on mount/unmount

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

    // Set canvas size
    boardCanvas.width = CANVAS_SIZE_PX;
    boardCanvas.height = CANVAS_SIZE_PX;
    spriteCanvas.width = CANVAS_SIZE_PX;
    spriteCanvas.height = CANVAS_SIZE_PX;

    // Clear sprite canvas
    spriteCtx.clearRect(0, 0, CANVAS_SIZE_PX, CANVAS_SIZE_PX);

    // Draw board background
    boardCtx.imageSmoothingEnabled = false;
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
    const blitSpriteCenteredAt = (
      spriteName,
      tileX,
      tileY,
      dx = 0,
      dy = 0,
      useWhiteFilter = false
    ) => {
    const blitSpriteCenteredAt = (
      spriteName,
      tileX,
      tileY,
      dx = 0,
      dy = 0,
      useWhiteFilter = false
    ) => {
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

      spriteCtx.imageSmoothingEnabled = false;
      // Save context state
      spriteCtx.save();

      // Draw the sprite first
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

      // Apply white filter if needed (overlay white to make it appear brighter/whiter)
      if (useWhiteFilter) {
        spriteCtx.globalCompositeOperation = "screen";
        spriteCtx.fillStyle = "white";
        spriteCtx.fillRect(
          tlx,
          tly,
          PX_PER_SPRITE * SPRITE_RENDERING_SCALE,
          PX_PER_SPRITE * SPRITE_RENDERING_SCALE
        );
      }

      // Restore context state
      spriteCtx.restore();

      // Apply white filter if needed (overlay white to make it appear brighter/whiter)
      if (useWhiteFilter) {
        spriteCtx.globalCompositeOperation = "screen";
        spriteCtx.fillStyle = "white";
        spriteCtx.fillRect(
          tlx,
          tly,
          PX_PER_SPRITE * SPRITE_RENDERING_SCALE,
          PX_PER_SPRITE * SPRITE_RENDERING_SCALE
        );
      }

      // Restore context state
      spriteCtx.restore();
    };

    if (matchStates && matchStates[currentMatchStateIndex]) {
      const currentState = matchStates[currentMatchStateIndex];
      const mapState = currentState.map_state;
      const gameState = currentState.game_state;
      const gameState = currentState.game_state;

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
                isLight ? "trapdoor_light" : "trapdoor_dark",
                x,
                y
              );
              break;
            case GridValues.TRAPDOOR_HIGHLIGHTED:
              blitSpriteCenteredAt(
                isLight ? "trapdoor_light" : "trapdoor_dark",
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
              // If flashing and flashState is true, use white filter; otherwise use normal
              if (isFlashing && flashingChicken === "A") {
                blitSpriteCenteredAt(
                  `${playerASkin}_white`,
                  x,
                  y,
                  0,
                  -4,
                  flashState
                );
              } else {
                blitSpriteCenteredAt(`${playerASkin}_white`, x, y, 0, -4);
              }
              // If flashing and flashState is true, use white filter; otherwise use normal
              if (isFlashing && flashingChicken === "A") {
                blitSpriteCenteredAt(
                  `${playerASkin}_white`,
                  x,
                  y,
                  0,
                  -4,
                  flashState
                );
              } else {
                blitSpriteCenteredAt(`${playerASkin}_white`, x, y, 0, -4);
              }
              break;
            case GridValues.PLAYER_B:
              // If flashing and flashState is true, use white sprite; otherwise use normal (black)
              if (isFlashing && flashingChicken === "B" && flashState) {
                blitSpriteCenteredAt(`${playerBSkin}_white`, x, y, 0, -4);
              } else if (isFlashing && flashingChicken === "B" && !flashState) {
                // Normal sprite (black)
                blitSpriteCenteredAt(`${playerBSkin}_black`, x, y, 0, -4);
              } else {
                blitSpriteCenteredAt(`${playerBSkin}_black`, x, y, 0, -4);
              }
              // If flashing and flashState is true, use white sprite; otherwise use normal (black)
              if (isFlashing && flashingChicken === "B" && flashState) {
                blitSpriteCenteredAt(`${playerBSkin}_white`, x, y, 0, -4);
              } else if (isFlashing && flashingChicken === "B" && !flashState) {
                // Normal sprite (black)
                blitSpriteCenteredAt(`${playerBSkin}_black`, x, y, 0, -4);
              } else {
                blitSpriteCenteredAt(`${playerBSkin}_black`, x, y, 0, -4);
              }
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
    isFlashing,
    flashingChicken,
    flashState,
    isFlashing,
    flashingChicken,
    flashState,
  ]);

  return (
    <div className="flex justify-center items-center min-w-screen">
      <div
        style={{
          width: CANVAS_SIZE_PX,
          height: CANVAS_SIZE_PX,
          position: "relative",
        }}
      >
        <canvas ref={boardCanvasRef} className="game-canvas" />
        <canvas ref={spriteCanvasRef} className="game-canvas" />
      </div>
    </div>
  );
}
