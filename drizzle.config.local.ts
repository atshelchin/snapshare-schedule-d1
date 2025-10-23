import { defineConfig } from 'drizzle-kit';
import { resolve } from 'path';
import { readdirSync } from 'fs';

// Find the D1 local SQLite database file
const d1LocalDir = resolve('.wrangler/state/v3/d1/miniflare-D1DatabaseObject');
let dbPath = '';

try {
	const files = readdirSync(d1LocalDir).filter((f: string) => f.endsWith('.sqlite'));
	if (files.length > 0) {
		dbPath = resolve(d1LocalDir, files[0]);
	}

	console.log({ dbPath });
} catch (e) {
	console.warn("D1 local database not found. Please run 'npm run dev' first.", e);
}

console.log({ dbPath }, 999);
export default defineConfig({
	dialect: 'sqlite',
	schema: './src/schema.ts',
	dbCredentials: {
		url: dbPath || 'file:.wrangler/state/v3/d1/miniflare-D1DatabaseObject/db.sqlite'
	}
});
