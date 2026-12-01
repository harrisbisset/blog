import { error } from '@sveltejs/kit';
import { getBoards } from '$lib/data/board';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const boards = await getBoards();
	const comment = boards
		.find((board) => board.title == params.board)
		?.comments.find((comment) => comment.name == params.comment);

	if (comment == undefined) error(404, 'Not found');

	return {
		comment_name: params.comment,
		title: comment.metadata?.title ?? comment.name
	};
};
