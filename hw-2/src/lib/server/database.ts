import { db } from '#lib/mongo.ts';
import { fail, redirect } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.ts';

const todos = db.collection('todos');

export async function getSessionUserId(request: Request): Promise<string | null> {
	const session = await auth.api.getSession({
		headers: request.headers
	});
	return session?.user?.id ?? null;
}

export async function getItems(userid: string, category: string | null = null) {
	if (!userid) {
		redirect(303, '/');
	}

	const query: Record<string, unknown> = { userid };
	if (category && category.trim() && category !== 'All') {
		query.category = category.trim();
	}

	return await todos
		.find(query, { projection: { _id: 0 } })
		.sort({ createdAt: -1 })
		.toArray();
}

export async function createItem(
	userid: string,
	description: string,
	category: string = 'General'
) {
	if (!userid) {
		redirect(303, '/');
	}

	// clean & check for description
	const trimmed = typeof description === 'string' ? description.trim() : '';
	if (!trimmed) {
		return fail(400, { error: 'item must have a description', description });
	}

	const existing = await todos.findOne({ userid, description: trimmed });
	if (existing) {
		return fail(422, { error: 'items must be unique', description: trimmed });
	}

	const normalizedCategory =
		typeof category === 'string' && category.trim() ? category.trim() : 'General';

	const newItem = {
		id: crypto.randomUUID(),
		userid,
		description: trimmed,
		category: normalizedCategory,
		purchased: false,
		createdAt: Date.now()
	};

	await todos.insertOne(newItem);
	return { item: newItem };
}

export async function buyItem(userid: string, itemid: string) {
	if (!userid) {
		redirect(303, '/');
	}

	const cleanId = typeof itemid === 'string' ? itemid.trim() : '';
	if (!cleanId) {
		return fail(400, { error: 'Invalid item' });
	}

	const item = await todos.findOne({ id: cleanId });
	if (!item) {
		return fail(404, { error: 'Item not found' });
	}
	if (item.userid !== userid) {
		return fail(403, { error: 'Unauthorized' });
	}

	const nextPurchased = !item.purchased;
	await todos.updateOne(
		{ id: cleanId, userid },
		{ $set: { purchased: nextPurchased } }
	);

	return { purchased: nextPurchased };
}

export async function deleteItem(userid: string, itemid: string) {
	if (!userid) {
		redirect(303, '/');
	}

	const cleanId = typeof itemid === 'string' ? itemid.trim() : '';
	if (!cleanId) {
		return fail(400, { error: 'Invalid item' });
	}

	const item = await todos.findOne({ id: cleanId });
	if (!item) {
		return fail(404, { error: 'Item not found' });
	}
	if (item.userid !== userid) {
		return fail(403, { error: 'Unauthorized' });
	}

	await todos.deleteOne({ id: cleanId, userid });
	return { deleted: true };
}