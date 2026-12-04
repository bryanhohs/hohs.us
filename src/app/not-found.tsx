'use client'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center w-full h-full z-10 my-75">
      <div className="flex text-center">
            404: Not Found
      </div>
      <div className="flex text-center mt-3">
            The file you requested was not found.
      </div>
    </div>
  )
}
