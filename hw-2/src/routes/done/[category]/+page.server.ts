// almost identical to todos[category], just delets instead of create
import { redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import {
	buyItem,
	deleteItem,
	getItems,
	getUserId
} from '#lib/server/database.ts';

export const load: PageServerLoad = async ({ params, request }) => {
	const userId = await getUserId(request);
	if (!userId) {
		redirect(303, '/');
	}

	const items = await getItems(userId, params.category);
	return {
		items: items.filter((item) => item.purchased),
		category: params.category
	};
};

export const actions: Actions = {
	toggle: async ({ request }) => {
		const userId = await getUserId(request);
		if (!userId) {
			redirect(303, '/');
		}

		const formData = await request.formData();
		const rawId = formData.get('id');
		const id = typeof rawId === 'string' ? rawId : '';

		return await buyItem(userId, id);
	},

	delete: async ({ request }) => {
		const userId = await getUserId(request);
		if (!userId) {
			redirect(303, '/');
		}

		const formData = await request.formData();
		const rawId = formData.get('id');
		const id = typeof rawId === 'string' ? rawId : '';

		return await deleteItem(userId, id);
	}
};