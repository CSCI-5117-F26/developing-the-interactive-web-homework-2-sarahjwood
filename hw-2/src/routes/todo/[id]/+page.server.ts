import { error, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import {
	buyItem,
	editItem,
	getItem,
	getUserId, 
	getCategories
} from '#lib/server/database.ts';

export const load: PageServerLoad = async ({ params, request }) => {
	const userId = await getUserId(request);
	if (!userId) {
		redirect(303, '/');
	}

	const [item, categories] = await Promise.all([
		getItem(userId, params.id),
		getCategories(userId)
	]);

	if (!item) {
		error(404, 'Item not found');
	}

	return { item, categories };
};

export const actions: Actions = {
	update: async ({ params, request }) => {
		const userId = await getUserId(request);
		if (!userId) {
			redirect(303, '/');
		}

		const formData = await request.formData();
		const description = String(formData.get('description') ?? '');
		const rawCategory = formData.get('category');
		const category =
			typeof rawCategory === 'string' && rawCategory.trim() ? rawCategory.trim() : '';

		return await editItem(userId, params.id, description, category);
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