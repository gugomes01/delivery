import path from 'node:path';
import type {PrismaConfig} from 'prisma';
import dotenv from 'dotenv';
import { de } from 'zod/v4/locales';

dotenv.config({
    path: "./.env"
})

export default {
    schema: path.join("prisma", 'schema'),
    migrations: {
        path: path.join("prisma", "migrations")
    }

} satisfies PrismaConfig;
