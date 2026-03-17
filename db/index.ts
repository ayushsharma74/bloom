import 'dotenv/config';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from './schema';
import { eq } from 'drizzle-orm';
import { createClient } from "@libsql/client";

// import { drizzle } from "drizzle-orm/libsql";

const turso = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

export const db = drizzle(turso, { schema });

// You can specify any property from the libsql connection options
// const db = drizzle({ connection: { url: process.env.DB_FILE_NAME! }, schema: schema });


export async function saveBouquet(data: {
  flowers: unknown;
  arrangement: string;
  wrapping: unknown;
  themeId: string;
  letter?: string;
  recipientName?: string;
  senderName?: string;
}) {
  const id = crypto.randomUUID();
  const createdAt = new Date();

  // TODO: Implement actual database insert after setting up drizzle-kit
  await db.insert(schema.bouquets).values({
    id,
    flowers: JSON.stringify(data.flowers),
    arrangement: data.arrangement,
    wrapping: JSON.stringify(data.wrapping),
    themeId: data.themeId,
    letter: data.letter || null,
    recipientName: data.recipientName || null,
    senderName: data.senderName || null,
    createdAt,
  });

  // For now, return a mock ID
  console.log("Would save bouquet:", { id, ...data, createdAt });

  return { id, success: true };
}

export async function getBouquetById(id: string) {
  // TODO: Implement actual database query
  const result = await db.select().from(schema.bouquets).where(eq(schema.bouquets.id, id)).get();
  console.log(result);

  return result;

}

