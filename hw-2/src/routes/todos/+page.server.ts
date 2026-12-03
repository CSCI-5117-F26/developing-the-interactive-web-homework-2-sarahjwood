import { redirect, fail } from '@sveltejs/kit';
import * as database from '#lib/server/database.ts';

export async function load({ locals }) {
	if (!locals.user) {
		redirect(303, '/');
	}

	const [items, categories] = await Promise.all([
		database.getItems(locals.user.id),
		database.getCategories(locals.user.id)
	]);

	return {
		user: locals.user,
		items,
		categories
	};
}

export const actions = {
	create: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		const data = await request.formData();
		// needed to add one million error checks to avoid red squiggles of doom 
		const rawDescription = data.get('description');
		const description = typeof rawDescription === 'string' ? rawDescription : '';

		const rawCategory = data.get('category');
		const category = typeof rawCategory === 'string' && rawCategory.trim() ? rawCategory.trim() : 'General';

		try {
			await database.createItem(locals.user.id, description, category);
		} catch (error) {
			return fail(422, {
				description,
				error: error.message
			});
		}
	},

	toggle: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		const data = await request.formData();
		const rawId = data.get('id');
		const id = typeof rawId === 'string' ? rawId : '';

		await database.buyItem(locals.user.id, id);
	},

	createCategory: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}
	
		const data = await request.formData();
		const rawCategory = data.get('category');
		const category = typeof rawCategory === 'string' ? rawCategory : '';
	
		return await database.createCategory(locals.user.id, category);
	},

	deleteCategory: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		const data = await request.formData();
		const rawCategory = data.get('category');
		const category = typeof rawCategory === 'string' ? rawCategory : '';

		const result = await database.deleteCategory(locals.user.id, category);
		if (result && typeof result === 'object' && 'status' in result) {
			return result;
		}

		return { deleted: true };
	}
};