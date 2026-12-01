import { error } from '@sveltejs/kit';
import { getBlogPosts } from '$lib/data/blog';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const posts = await getBlogPosts();
	const post = posts.find((post) => post.name == params.post);

	if (post == undefined) error(404, 'Not found');

	return {
		post_name: params.post,
		title: post.metadata.title
	};
};
