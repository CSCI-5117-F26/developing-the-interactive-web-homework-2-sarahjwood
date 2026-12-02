import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getItem, getUserId } from '#lib/server/database.ts';

export const load: PageServerLoad = async ({ params, request }) => {
	const userId = await getUserId(request);
	if (!userId) {
		redirect(303, '/');
	}

	const item = await getItem(userId, params.id);
	if (!item) {
		error(404, 'To-do item not found');
	}

	return { item };
};