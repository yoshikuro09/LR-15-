"use client";

export default function Error({ error, reset }) {
return ( <main className="flex justify-center items-center flex-col gap-6 py-10"> 
<h1 className="text-3xl font-semibold text-red-400">Something went wrong!</h1>

  <p className="text-lg text-primary-300">
    {error?.message || "Unexpected error occurred"}
  </p>

  <button
    onClick={reset}
    className="inline-block bg-accent-500 text-primary-800 px-6 py-3 text-lg rounded-md hover:bg-accent-400 transition"
  >
    Try again
  </button>
</main>

);
}
