import { 
	BOARD_BORDER_PX, 
	BOARD_FILE, 
	BOARD_IMAGE_PX, 
	BOARD_RENDERING_SCALE, 
	getLocOnSpritesheet, 
	PX_PER_SPRITE, 
	PX_PER_TILE, 
	SPRITE_RENDERING_SCALE, 
	SPRITESHEET_FILE, 
	SPRITESHEET_INDEX 
} from "./spritesheet";

/**
 * Handler for rendering game things onto a canvas element.
 */
export class BoardRenderer {

	public static CANVAS_SIZE_PX = BOARD_IMAGE_PX * BOARD_RENDERING_SCALE;

	public spriteCanvas: HTMLCanvasElement;
	public boardCanvas: HTMLCanvasElement;
	public spriteCtx: CanvasRenderingContext2D;
	public boardCtx: CanvasRenderingContext2D;

	public spritesheet: HTMLImageElement;
	public boardImage: HTMLImageElement;

	constructor(
		spriteCanvas: HTMLCanvasElement, 
		boardCanvas: HTMLCanvasElement,
		onSpritesheetLoaded?: () => void
	) {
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
		this.preloadAssets(onSpritesheetLoaded);
	}

	/**
	 * preloads assets for the game (sprites, map textures, etc.).
	 * 
	 * Doesnt actually do anything on screen, but this helps with performance, i think.
	 */
	preloadAssets(callbackfn?: () => void) {

		// disable smoothing so that the pixelart doesnt get cooked
		this.spriteCtx.imageSmoothingEnabled = false;
		this.boardCtx.imageSmoothingEnabled = false;
		this.spritesheet.src = SPRITESHEET_FILE;

		console.log(`preloading spritesheet from ${SPRITESHEET_FILE}`);
		this.spritesheet.onload = () => {
			callbackfn?.();
		};
		this.boardImage.src = BOARD_FILE;
	}

	/**
	 * Blit a sprite centered at the center of the square (sqx, sqy) (0-indexed).
	 * 
	 * Can optionally specify dx, dy offsets, which operate in units of "sprite pixels",
	 * i.e. dx=1 will appear to move the sprite by the size of one "pixel art pixel" rightward.
	 */
	blitSpriteCenteredAt(name: keyof typeof SPRITESHEET_INDEX, tileX: number, tileY: number, dx?: number, dy?: number) {

		if (!this.spritesheet) {
			throw new Error("Spritesheet not loaded yet!");
		}

		const { x, y } = getLocOnSpritesheet(name);
		const boardBorderOffset = BOARD_BORDER_PX * BOARD_RENDERING_SCALE;
		const tlx = boardBorderOffset + tileX*PX_PER_TILE*SPRITE_RENDERING_SCALE - SPRITE_RENDERING_SCALE*(PX_PER_SPRITE-PX_PER_TILE)/2 + (dx || 0);
		const tly = boardBorderOffset + tileY*PX_PER_TILE*SPRITE_RENDERING_SCALE - SPRITE_RENDERING_SCALE*(PX_PER_SPRITE-PX_PER_TILE)/2 + (dy || 0);
		
		this.spriteCtx.drawImage(this.spritesheet, 
			x*PX_PER_SPRITE, 
			y*PX_PER_SPRITE, 
			PX_PER_SPRITE, 
			PX_PER_SPRITE, 
			tlx, tly, PX_PER_SPRITE*SPRITE_RENDERING_SCALE, PX_PER_SPRITE*SPRITE_RENDERING_SCALE
		);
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

		this.boardCtx.drawImage(this.boardImage, 
			0, 0, this.boardImage.width, this.boardImage.height, 
			0, 0, this.boardCanvas.width, this.boardCanvas.height
		);
	}

	blitTestSprites() {
		// tests!!!
		this.blitSpriteCenteredAt("trapdoor_light", 1, 5);
		this.blitSpriteCenteredAt("trapdoor_dark", 2, 5);
		this.blitSpriteCenteredAt("trapdoor_light", 6, 6);
		this.blitSpriteCenteredAt("trapdoor_dark", 3, 6);

		this.blitSpriteCenteredAt("chicken_oslo_white", 0, 0, 0, -4);
		this.blitSpriteCenteredAt("chicken_derek_white", 1, 0, 0, -4);
		this.blitSpriteCenteredAt("chicken_gumbo_white", 2, 0, 0, -4);
		this.blitSpriteCenteredAt("chicken_jockey_white", 3, 0, 0, -4);
		this.blitSpriteCenteredAt("chicken_nugget_white", 4, 0, 0, -4);
		this.blitSpriteCenteredAt("chicken_oslo_white", 0, 1, 0, -4);
		this.blitSpriteCenteredAt("chicken_derek_white", 1, 1, 0, -4);
		this.blitSpriteCenteredAt("chicken_gumbo_white", 2, 1, 0, -4);
		this.blitSpriteCenteredAt("chicken_jockey_white", 3, 1, 0, -4);
		this.blitSpriteCenteredAt("chicken_nugget_white", 4, 1, 0, -4);

		this.blitSpriteCenteredAt("chicken_oslo_black", 0, 2, 0, -4);
		this.blitSpriteCenteredAt("chicken_derek_black", 1, 2, 0, -4);
		this.blitSpriteCenteredAt("chicken_gumbo_black", 2, 2, 0, -4);
		this.blitSpriteCenteredAt("chicken_jockey_black", 3, 2, 0, -4);
		this.blitSpriteCenteredAt("chicken_nugget_black", 4, 2, 0, -4);
		this.blitSpriteCenteredAt("chicken_oslo_black", 0, 3, 0, -4);
		this.blitSpriteCenteredAt("chicken_derek_black", 1, 3, 0, -4);
		this.blitSpriteCenteredAt("chicken_gumbo_black", 2, 3, 0, -4);
		this.blitSpriteCenteredAt("chicken_jockey_black", 3, 3, 0, -4);
		this.blitSpriteCenteredAt("chicken_nugget_black", 4, 3, 0, -4);

		this.blitSpriteCenteredAt("egg_white", 6, 0);
		this.blitSpriteCenteredAt("egg_black", 6, 1);
		this.blitSpriteCenteredAt("egg_white", 7, 0);
		this.blitSpriteCenteredAt("egg_black", 7, 1);
		this.blitSpriteCenteredAt("turd_white", 6, 2);
		this.blitSpriteCenteredAt("turd_black", 6, 3);
		this.blitSpriteCenteredAt("turd_white", 7, 2);
		this.blitSpriteCenteredAt("turd_black", 7, 3);
	}

	/**
	 * Update the canvas size based on screen size. Call on 
	 * something like a screen resize or layout change.
	 */
	updateCanvasSize() {
		this.spriteCanvas.width = BoardRenderer.CANVAS_SIZE_PX;
		this.boardCanvas.width = BoardRenderer.CANVAS_SIZE_PX;
		this.spriteCanvas.height = BoardRenderer.CANVAS_SIZE_PX;
		this.boardCanvas.height = BoardRenderer.CANVAS_SIZE_PX;
	}
}