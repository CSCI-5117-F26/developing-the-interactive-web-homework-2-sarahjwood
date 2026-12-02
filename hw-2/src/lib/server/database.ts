import { db } from '#lib/mongo.ts';
import { fail, redirect } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.ts';
import { ObjectId } from 'mongodb';

const todos = db.collection('todos');
// seperate collection for smoother deletion
const categories = db.collection('categories');

// data schema
export interface Item {
	id: string;
	userid: string;
	description: string;
	category: string;
	purchased: boolean;
	createdAt: number;
}

export async function getUserId(request: Request): Promise<string | null> {
	const session = await auth.api.getSession({
		headers: request.headers
	});
	return session?.user?.id ?? null;
}

export async function getItems(
	userid: string,
	category: string | null = null
): Promise<Item[]> {
	if (!userid) {
		redirect(303, '/');
	}

	const query: Record<string, unknown> = { userid };
	if (category && category.trim() && category !== 'General') {
		query.category = category.trim();
	}

	const docs = await todos.find(query).sort({ createdAt: -1 }).toArray();
	return docs.map((doc) => ({
		id: doc._id.toString(),
		userid: String(doc.userid ?? userid),
		description: String(doc.description ?? ''),
		category: String(doc.category ?? 'General'),
		purchased: Boolean(doc.purchased),
		createdAt: Number(doc.createdAt ?? 0)
	}));
}

export async function getItem(userid: string, itemid: string): Promise<Item | null> {
	if (!userid) {
		redirect(303, '/');
	}

	if (!ObjectId.isValid(itemid)) {
		return null;
	}
	const objId = new ObjectId(itemid);

	const item = await todos.findOne({ _id: objId });
	if (!item || item.userid !== userid) {
		return null;
	}

	return {
		id: item._id.toString(),
		userid: String(item.userid ?? userid),
		description: String(item.description ?? ''),
		category: String(item.category ?? 'General'),
		purchased: Boolean(item.purchased),
		createdAt: Number(item.createdAt ?? 0)
	};
}

export async function createItem(
	userid: string,
	description: string,
	rawCategory: string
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

	const category =
		typeof rawCategory === 'string' && rawCategory.trim() ? rawCategory.trim() : 'General';

	if (category !== 'General') {
		await categories.updateOne(
			{ userid, name: category },
			{ $setOnInsert: { userid, name: category, createdAt: Date.now() } },
			{ upsert: true }
		);
	}

	const doc = {
		userid,
		description: trimmed,
		category: category,
		purchased: false,
		createdAt: Date.now()
	};

	const result = await todos.insertOne(doc);
	return {
		item: {
			...doc,
			id: result.insertedId.toString()
		}
	};
}

export async function buyItem(userid: string, itemid: string) {
	if (!userid) {
		redirect(303, '/');
	}

	if (!ObjectId.isValid(itemid)) {
		return fail(400, { error: 'Invalid item' });
	}
	const objId = new ObjectId(itemid);

	const item = await todos.findOne({ _id: objId });
	if (!item) {
		return fail(404, { error: 'Item not found' });
	}
	if (item.userid !== userid) {
		return fail(403, { error: 'Unauthorized' });
	}

	const nextPurchased = !item.purchased;
	await todos.updateOne(
		{ _id: objId, userid },
		{ $set: { purchased: nextPurchased } }
	);

	return { purchased: nextPurchased };
}

export async function deleteItem(userid: string, itemid: string) {
	if (!userid) {
		redirect(303, '/');
	}

	if (!ObjectId.isValid(itemid)) {
		return fail(400, { error: 'Invalid item' });
	}
	const objId = new ObjectId(itemid);

	const item = await todos.findOne({ _id: objId });
	if (!item) {
		return fail(404, { error: 'Item not found' });
	}
	if (item.userid !== userid) {
		return fail(403, { error: 'Unauthorized' });
	}

	await todos.deleteOne({ _id: objId, userid });
	return { deleted: true };
}

export async function editItem(
	userid: string,
	itemid: string,
	description: string,
	category?: string
) {
	if (!userid) {
		redirect(303, '/');
	}

	if (!ObjectId.isValid(itemid)) {
		return fail(400, { error: 'Invalid item' });
	}
	const objId = new ObjectId(itemid);

	const trimmed = typeof description === 'string' ? description.trim() : '';
	if (!trimmed) {
		return fail(400, { error: 'item must have a description', description });
	}

	const item = await todos.findOne({ _id: objId });
	if (!item) {
		return fail(404, { error: 'Item not found' });
	}
	if (item.userid !== userid) {
		return fail(403, { error: 'Unauthorized' });
	}

	// double check to make sure someone doesnt update it to an existing item
	const duplicate = await todos.findOne({
		userid,
		description: trimmed,
		_id: { $ne: objId }
	});
	if (duplicate) {
		return fail(422, { error: 'items must be unique', description: trimmed });
	}

	const nextCategory =
		typeof category === 'string' && category.trim()
			? category.trim()
			: String(item.category ?? 'General');

	if (nextCategory !== 'General') {
		await categories.updateOne(
			{ userid, name: nextCategory },
			{ $setOnInsert: { userid, name: nextCategory, createdAt: Date.now() } },
			{ upsert: true }
		);
	}

	await todos.updateOne(
		{ _id: objId, userid },
		{ $set: { description: trimmed, category: nextCategory } }
	);

	return { saved: true, description: trimmed, category: nextCategory };
}

export async function getCategories(userid: string): Promise<string[]> {
	if (!userid) {
		redirect(303, '/');
	}

	const [categoryDocs, todoCategories] = await Promise.all([
		categories.find({ userid }).toArray(),
		todos.distinct('category', { userid })
	]);

	const names = [
		...categoryDocs.map((doc) => String(doc.name ?? '').trim()),
		...todoCategories.map((cat) => String(cat ?? '').trim())
	].filter(Boolean);

	const all = ['General', ...names];
	return [...new Set(all)];
}

export async function createCategory(userid: string, category: string) {
	if (!userid) {
		redirect(303, '/');
	}

	const trimmed = typeof category === 'string' ? category.trim() : '';
	if (!trimmed) {
		return fail(400, { error: 'Category name cannot be empty' });
	}

	if (trimmed !== 'General') {
		await categories.updateOne(
			{ userid, name: trimmed },
			{ $setOnInsert: { userid, name: trimmed, createdAt: Date.now() } },
			{ upsert: true }
		);
	}

	return { created: true, category: trimmed };
}

export async function deleteCategory(userid: string, category: string) {
	if (!userid) {
		redirect(303, '/');
	}

	const trimmed = typeof category === 'string' ? category.trim() : '';
	if (!trimmed || trimmed === 'General') {
		return fail(400, { error: 'this is in fact the default' });
	}

	await categories.deleteOne({ userid, name: trimmed });
	await todos.updateMany({ userid, category: trimmed }, { $set: { category: 'General' } });

	return { deleted: true, category: trimmed };
}