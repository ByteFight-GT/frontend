/**
 * px that each square in the board will be sized up to 
 */
export const PX_PER_TILE = 20;

/** size in px of the raw image of each sprite */
export const PX_PER_SPRITE = 24;

/** map size (8x8) */
export const TILES_PER_SIDE = 8;

/** px width the board border is in the raw image */
export const BOARD_BORDER_PX = 1;

/** raw resolution (px per side) of the entire board image */
export const BOARD_IMAGE_PX = 82;

/** scale factor between raw sprite images and the final rendered size on the canvas */
export const SPRITE_RENDERING_SCALE = 4;

/** scale factor between raw board images and its final rendered size on the canvas */
export const BOARD_RENDERING_SCALE = 8;

export const BOARD_FILE = "/board.png";
export const SPRITESHEET_FILE = "/spritesheet.png";

export const SPRITESHEET_INDEX = {
	trapdoor_light: { x: 0, y: 0 },
	trapdoor_dark: { x: 1, y: 0 },
	egg_white: { x: 0, y: 1 },
	egg_black: { x: 1, y: 1 },
	turd_white: { x: 0, y: 2 },
	turd_black: { x: 1, y: 2 },

	chicken_oslo_white: { x: 2, y: 0 },
	chicken_derek_white: { x: 2, y: 1 },
	chicken_gumbo_white: { x: 2, y: 2 },
	chicken_jockey_white: { x: 2, y: 3 },
	chicken_nugget_white: { x: 2, y: 4 },

	chicken_oslo_black: { x: 3, y: 0 },
	chicken_derek_black: { x: 3, y: 1 },
	chicken_gumbo_black: { x: 3, y: 2 },
	chicken_jockey_black: { x: 3, y: 3 },
	chicken_nugget_black: { x: 3, y: 4 },
} as const;

export function getLocOnSpritesheet(name: keyof typeof SPRITESHEET_INDEX): { x: number; y: number } {
	return SPRITESHEET_INDEX[name];
}