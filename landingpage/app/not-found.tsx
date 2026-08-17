import Link from 'next/link'

export default function NotFound() {
  return (
    <main
      className="not-found-page px-base-pading"
      data-visual-section="not-found"
    >
      <div className="not-found-content max-w-page container mx-auto">
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h1>Page not found</h1>
        <p className="not-found-message">
          Sorry, we couldn&apos;t find the page you&apos;re looking for.
          Let&apos;s get you back to a familiar place.
        </p>
        <Link className="not-found-home-link" href="/">
          Back to home
        </Link>
      </div>
    </main>
  )
}
