'use client'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center w-full h-full z-10 my-75">
      <div className="flex text-center">
        <p className="prose text-4xl font-[900] text-zinc-600 dark:text-zinc-400">
          404: Not Found
        </p>
      </div>
      <div className="flex text-center mt-3">
        <p className="prose text-lg font-medium text-zinc-600 dark:text-zinc-400">
          The file you requested was not found.
        </p>
      </div>
    </div>
  )
}
