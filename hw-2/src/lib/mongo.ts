// MongoDB setup from flashcard lecture : ))

import { MONGODB_URI } from '$app/env/private';
import { BSON, MongoClient, ObjectID } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";
import { fail, redirect } from '@sveltejs/kit';
import { auth } from "#lib/auth.server.ts"

//https://www.mongodb.com/docs/drivers/node/current/data-formats/extended-json/

export const EJSON = BSON.EJSON;
export const mongo_client = new MongoClient(MONGODB_URI);
attachDatabasePool(mongo_client);
export const db = mongo_client.db('sound_db')
