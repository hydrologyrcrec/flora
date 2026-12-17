import type { Metadata } from "next";

export const metadata: Metadata = { title: "Enter password | FloRA" };

export default async function AccessPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#0e1212] px-4 text-white">
      <form
        action="/api/app-access"
        method="post"
        className="w-full max-w-sm rounded-2xl border border-[#596362] bg-[#101a1a] p-6"
      >
        <h1 className="mb-5 text-2xl font-semibold">FloRA</h1>
        <label htmlFor="app-password" className="mb-2 block text-sm">
          Application password
        </label>
        <input
          id="app-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          autoFocus
          className="w-full rounded-lg border border-[#596362] bg-[#0e1212] px-3 py-2 text-white"
        />
        {error && (
          <p role="alert" className="mt-3 text-sm text-red-300">
            Incorrect password.
          </p>
        )}
        <button
          type="submit"
          className="mt-5 w-full rounded-lg bg-[#2768bf] px-4 py-2 font-medium text-white hover:bg-[#3479d5]"
        >
          Enter FloRA
        </button>
      </form>
    </main>
  );
}
