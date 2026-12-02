import { redirect } from '@sveltejs/kit';
import * as database from '#lib/server/database.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(303, '/');
	}

	const [items, categories] = await Promise.all([
		database.getItems(locals.user.id),
		database.getCategories(locals.user.id)
	]);

	return {
		items,
		categories
	};
};

export const actions: Actions = {
	toggle: async ({ request, locals }) => {
		const data = await request.formData();
		const id = String(data.get('id') ?? '');
		return await database.buyItem(locals.user?.id ?? '', id);
	},

	delete: async ({ request, locals }) => {
		const data = await request.formData();
		const id = String(data.get('id') ?? '');
		return await database.deleteItem(locals.user?.id ?? '', id);
	}
};