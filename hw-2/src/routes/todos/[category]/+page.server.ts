import { error, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import {
	buyItem,
	createItem,
	getItems,
	getUserId
} from '#lib/server/database.ts';

// this is like the same thing for the billionth time but I have yet to find reusability for the server.ts code : //
export const load: PageServerLoad = async ({ params, request }) => {
	const userId = await getUserId(request);
	if (!userId) {
		redirect(303, '/');
	}

	const items = await getItems(userId, params.category);
	if (!items) {
		error(404, 'Items not found');
	}

	return { items, category: params.category };
};

export const actions: Actions = {
	create: async ({ params, request }) => {
		const userId = await getUserId(request);
		if (!userId) {
			redirect(303, '/');
		}

		const formData = await request.formData();
		const rawDescription = formData.get('description');
		const description = typeof rawDescription === 'string' ? rawDescription : '';

		const category = params.category?.trim() || 'General';

		const result = await createItem(userId, description, category);
		if (result && typeof result === 'object' && 'status' in result) {
			return result;
		}

		return { created: true };
	},

	toggle: async ({ request }) => {
		const userId = await getUserId(request);
		if (!userId) {
			redirect(303, '/');
		}

		const formData = await request.formData();
		const rawId = formData.get('id');
		const id = typeof rawId === 'string' ? rawId : '';

		return await buyItem(userId, id);
	}
};

