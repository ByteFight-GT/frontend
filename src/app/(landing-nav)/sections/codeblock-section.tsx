'use client';

import { CodeBlock } from '@/components/ui/code-block';
import React from 'react';

const EXAMPLE_CODE = `from game import *
from collections.abc import Callable
import random
class PlayerController:
	# for the controller to read
	def init(self, time_left: Callable):
		return

	def bid(self, board: PlayerBoard, time_left: Callable) -> int:
		return 0

	def play(self, board: PlayerBoard, time_left: Callable) -> Move:
		valid_moves = board.get_valid_moves()
		return random.choice(valid_moves)
`;

export const CodeBlockSection = () => {
	return (
		<section title="Example Bot" className="w-full flex flex-col xl:flex-row gap-8 max-w-[1248px] justify-center items-center xl:items-start xl:justify-between">
			<h2 className="!leading-tight text-4xl sm:text-5xl md:text-6xl text-foreground">
				Build Your First Bot with just <span className="text-primary font-semibold">Two Functions</span>
			</h2>
			<div className="max-w-full sm:max-w-xl md:max-w-2xl">
				<CodeBlock
				language="python"
				filename="PlayerController.py"
				highlightLines={[9, 12]}
				code={EXAMPLE_CODE} />
			</div>
		</section>
	);
};
