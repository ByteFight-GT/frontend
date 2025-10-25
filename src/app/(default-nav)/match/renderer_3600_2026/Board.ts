import { BOARD_BORDER_PX, BOARD_FILE, getSpritesheetLoc, PX_PER_SPRITE, PX_PER_TILE, SPRITESHEET_FILE, SPRITESHEET_INDEX } from "./spritesheet";

/**
 * Handler for rendering game things onto a canvas element.
 */
export class BoardRenderer {

	public spriteCanvas: HTMLCanvasElement;
	public boardCanvas: HTMLCanvasElement;
	public spriteCtx: CanvasRenderingContext2D;
	public boardCtx: CanvasRenderingContext2D;

	public spritesheet: HTMLImageElement;
	public boardImage: HTMLImageElement;

	constructor(spriteCanvas: HTMLCanvasElement, boardCanvas: HTMLCanvasElement) {
		this.spriteCanvas = spriteCanvas;
		this.boardCanvas = boardCanvas;
		const _spriteCtx = spriteCanvas.getContext("2d");
		const _boardCtx = boardCanvas.getContext("2d");

		this.spritesheet = new Image();
		this.boardImage = new Image();

		if (!_spriteCtx || !_boardCtx) {
			// TODO - is there a way to handle this?
			throw new Error("Couldn't load canvas2d context!");
		}

		this.updateCanvasSize();

		this.spriteCtx = _spriteCtx;
		this.boardCtx = _boardCtx;
		this.preloadAssets();
	}

	/**
	 * preloads assets for the game (sprites, map textures, etc.).
	 * 
	 * Doesnt actually do anything on screen, but this helps with performance, i think.
	 */
	preloadAssets() {

		// disable smoothing so that the pixelart doesnt get cooked
		this.spriteCtx.imageSmoothingEnabled = false;
		this.boardCtx.imageSmoothingEnabled = false;
		this.spritesheet.src = SPRITESHEET_FILE;
		this.boardImage.src = BOARD_FILE;
	}

	blitSprite(name: keyof typeof SPRITESHEET_INDEX, dx: number, dy: number) {

		if (!this.spritesheet) {
			throw new Error("Spritesheet not loaded yet!");
		}

		const { x, y } = getSpritesheetLoc(name);
		this.spriteCtx.drawImage(this.spritesheet, x, y, PX_PER_SPRITE, PX_PER_SPRITE, dx, dy, PX_PER_SPRITE, PX_PER_SPRITE);
	}
	/**
	 * Blit a sprite centered at the center of the square (sqx, sqy) (0-indexed).
	 */
	blitSpriteCenteredAt(name: keyof typeof SPRITESHEET_INDEX, sqx: number, sqy: number) {

		if (!this.spritesheet) {
			throw new Error("Spritesheet not loaded yet!");
		}

		const { x, y } = getSpritesheetLoc(name);
		const tlx = sqx * PX_PER_TILE - (PX_PER_SPRITE-PX_PER_TILE)/2 + BOARD_BORDER_PX;
		const tly = sqy * PX_PER_TILE - (PX_PER_SPRITE-PX_PER_TILE)/2 + BOARD_BORDER_PX;
		this.spriteCtx.drawImage(this.spritesheet, x, y, PX_PER_SPRITE, PX_PER_SPRITE, tlx, tly, PX_PER_SPRITE, PX_PER_SPRITE);
	}

	/**
	 * Draws the base checkerboard pattern to the screen.
	 * 
	 * temp - can we like move this to a different layer or something
	 * to avoid having to constantly redraw?
	 */
	blitGrid() {
		if (!this.spritesheet) {
			throw new Error("Spritesheet not loaded yet!");
		}

		this.boardCtx.drawImage(this.boardImage, 0, 0, this.boardImage.width, this.boardImage.height, 0, 0, this.boardCanvas.width, this.boardCanvas.height);
	
		// test
		this.blitSpriteCenteredAt("trapdoor", 3, 3);
		this.blitSpriteCenteredAt("chicken_white_oslo", 0, 0);
		this.blitSpriteCenteredAt("chicken_white_derek", 1, 0);
		this.blitSpriteCenteredAt("chicken_white_chungus", 2, 0);
		this.blitSpriteCenteredAt("chicken_white_jockey", 3, 0);

		this.blitSpriteCenteredAt("trapdoor", 3, 4);
		this.blitSpriteCenteredAt("chicken_white_oslo", 0, 1);
		this.blitSpriteCenteredAt("chicken_white_derek", 1, 1);
		this.blitSpriteCenteredAt("chicken_white_chungus", 2, 1);
		this.blitSpriteCenteredAt("chicken_white_jockey", 3, 1);

		this.blitSpriteCenteredAt("egg_white", 5, 5);
		this.blitSpriteCenteredAt("egg_black", 5, 6);

	}

	/**
	 * Update the canvas size based on screen size. Call on 
	 * something like a screen resize or layout change.
	 */
	updateCanvasSize() {
		this.spriteCanvas.width = 164;
		this.boardCanvas.width = 164;
		this.spriteCanvas.height = 164;
		this.boardCanvas.height = 164;
	}
}