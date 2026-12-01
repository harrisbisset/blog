import { error } from '@sveltejs/kit';
import { getBoards } from '$lib/data/board';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ params }) => {
	const boards = await getBoards();

	if (!boards.some((board) => board.title == params.board)) error(404, 'Not found');

	return {
		board_name: params.board,
		title: params.board
	};
};
