import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="bg-static-background-primary flex min-h-screen flex-col items-center justify-center">
      <div className="px-base-pading md:px-base-5xl lg:px-base-7xl xl:px-base-pading gap-base-xl container mx-auto flex flex-col items-center justify-center text-center">
        <h1 className="text-static-content-brand-1 text-heading-h1 text-8xl leading-[120%] font-bold md:text-9xl">
          404
        </h1>
        <h2 className="text-static-content-dark text-heading-h4 leading-[120%] font-bold">
          Page Not Found
        </h2>
        <p className="text-static-content-secondary text-paragraph-p max-w-md leading-[150%] font-normal">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <div className="mt-base-l">
          <Link
            href="/"
            className="bg-interaction-action-background-secondary-base hover:bg-interaction-action-background-secondary-hover active:bg-interaction-action-background-secondary-active text-static-content-dark text-button-b2 inline-flex items-center justify-center rounded-[8px] px-8 py-3 leading-[150%] font-bold transition-colors"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  )
}
