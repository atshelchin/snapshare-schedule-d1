// import { type Env, deleteObjects } from './lib';

import { drizzle } from 'drizzle-orm/d1';
import { lt } from 'drizzle-orm';
import { files } from './schema';

// Describe your Env interface
export interface Env {
	DB: D1Database;
}

export default {
	async scheduled(controller: ScheduledController, env: Env) {
		console.log('cron processed');
		// 删除 D1 存储的数据
		const oneHourAgo = Date.now() - 3600000; // 1 hour = 3600000 ms
		const db = drizzle(env.DB);
		await db.delete(files).where(lt(files.created_at, oneHourAgo)).returning().all();
	}
};
