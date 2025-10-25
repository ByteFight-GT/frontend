type SpriteSheetLocInfo = { 
	x: number; 
	y: number; 
};

/**
 * number of pixels that each square in the board will be sized up to 
 */
export const PX_PER_TILE = 20;
export const PX_PER_SPRITE = 22;
export const BOARD_BORDER_PX = 2;
export const TILES_PER_SIDE = 8;

export const BOARD_FILE = "./assets/board.png";
export const SPRITESHEET_FILE = "./assets/spritesheet.png";

export const SPRITESHEET_INDEX = {
	trapdoor: { x: 0, y: 0 },
	chicken_white_oslo: { x: 0, y: 22 },
	chicken_white_derek: { x: 0, y: 44 },
	chicken_white_chungus: { x: 0, y: 66 },
	chicken_white_jockey: { x: 0, y: 88 },
	egg_white: { x: 44, y: 22 },
	egg_black: { x: 66, y: 22 },
} as const;

export function getSpritesheetLoc(name: keyof typeof SPRITESHEET_INDEX): SpriteSheetLocInfo {
	return SPRITESHEET_INDEX[name];
}