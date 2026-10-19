import {sqliteTable,text,integer,index} from 'drizzle-orm/sqlite-core';
export const enquiries=sqliteTable('enquiries',{
 id:text('id').primaryKey(),createdAt:integer('created_at').notNull(),name:text('name').notNull(),email:text('email').notNull(),company:text('company').notNull(),country:text('country').notNull(),destination:text('destination').notNull(),packaging:text('packaging').notNull(),items:text('items').notNull(),notes:text('notes').notNull(),sample:integer('sample',{mode:'boolean'}).notNull().default(false),language:text('language').notNull(),status:text('status').notNull().default('new')
},table=>[index('enquiries_created_at_idx').on(table.createdAt)]);
export const rateLimits=sqliteTable('rate_limits',{key:text('key').primaryKey(),count:integer('count').notNull(),expiresAt:integer('expires_at').notNull()});
