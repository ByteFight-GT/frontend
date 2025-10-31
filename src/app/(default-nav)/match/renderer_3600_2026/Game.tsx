import React from 'react';
import './boardstyles.css';
import { BoardRenderer } from './Board';

type Game_2026_3600Props = {
	// TODO
};


export const Game_2026_3600 = (props: Game_2026_3600Props) => {

	const boardCanvasRef = React.useRef<HTMLCanvasElement | null>(null);
	const spriteCanvasRef = React.useRef<HTMLCanvasElement | null>(null);
	const boardRendererRef = React.useRef<BoardRenderer | null>(null);

	React.useEffect(() => {
		if (!boardCanvasRef.current || !spriteCanvasRef.current) {
			return;
		}
		if (boardRendererRef.current) {
			return;
		}

		const boardRenderer = new BoardRenderer(
			spriteCanvasRef.current,
			boardCanvasRef.current, 
			() => {
				boardRenderer.blitGrid();
				boardRenderer.blitTestSprites();
			}
		);
		boardRendererRef.current = boardRenderer;

	}, [boardCanvasRef, spriteCanvasRef]);

	return (
		<div className="canvas-container">
			<canvas ref={boardCanvasRef} className="board-canvas" />
			<canvas ref={spriteCanvasRef} className="sprite-canvas" />
		</div>
	);
};
