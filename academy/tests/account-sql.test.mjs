import { test } from "node:test";
import { readdir, readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

// Only reproduce the Supabase auth functions consumed by the migrations.
// Use a fresh in-memory database, never a configured account or production URL.
test("account migrations and owner, deletion and conflict policies hold in PostgreSQL", async t => {
  const db = new PGlite();
  t.after(() => db.close());
  await db.exec(`
    create role authenticated;
    create role anon;
    create role service_role;
    create schema auth;
    create table auth.users(id uuid primary key);
    grant usage on schema auth to authenticated, anon;
    create function auth.jwt() returns jsonb language sql stable as
      $$select current_setting('request.jwt.claims', true)::jsonb$$;
    create function auth.uid() returns uuid language sql stable as
      $$select (auth.jwt()->>'sub')::uuid$$;
  `);
  for (const directory of ["migrations", "tests"]) {
    const base = new URL(`../../supabase/${directory}/`, import.meta.url);
    const scripts = (await readdir(base)).filter(name => name.endsWith(".sql")).sort();
    if (!scripts.length) throw Error(`No SQL found in ${directory}`);
    for (const name of scripts) {
      const sql = await readFile(new URL(name, base), "utf8");
      try {
        await db.exec(sql);
      } catch (error) {
        throw new Error(`${directory}/${name} failed`, { cause: error });
      }
    }
  }
});
