import { error, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import {
	buyItem,
	editItem,
	getItem,
	getUserId
} from '#lib/server/database.ts';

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

export const actions: Actions = {
	update: async ({ params, request }) => {
		const userId = await getUserId(request);
		if (!userId) {
			redirect(303, '/');
		}

		const formData = await request.formData();
		const description = String(formData.get('description') ?? '');

		return await editItem(userId, params.id, description);
	},

	done: async ({ params, request }) => {
		const userId = await getUserId(request);
		if (!userId) {
			redirect(303, '/');
		}

		const result = await buyItem(userId, params.id);
		if ('purchased' in result) {
			return { saved: true, purchased: result.purchased };
		}

		return result;
	}
};