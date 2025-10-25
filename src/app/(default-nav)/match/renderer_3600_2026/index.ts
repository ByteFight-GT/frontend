import { BoardRenderer } from "./Board";

const spriteCanvas = document.getElementById("sprite-canvas")! as HTMLCanvasElement;
const backgroundCanvas = document.getElementById("background-canvas")! as HTMLCanvasElement;

const boardRenderer = new BoardRenderer(spriteCanvas, backgroundCanvas);
boardRenderer.spritesheet.onload = () => {
	console.log("Spritesheet loaded!");
	boardRenderer.blitGrid();
}