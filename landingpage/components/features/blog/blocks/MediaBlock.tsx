import React from 'react'
import Image from 'next/image'
import { ContentBlock, MediaFileData } from '@/api/blog.api'

interface MediaBlockProps {
  data: ContentBlock
}

export function MediaBlock({ data }: MediaBlockProps) {
  if (data.__component !== 'shared.media' || !data.file) return null

  const file = data.file as MediaFileData
  const mime = file.mime || ''

  // Image handling
  if (mime.startsWith('image/')) {
    return (
      <figure className="my-base-l flex flex-col items-center">
        <div className="relative w-full max-w-full overflow-hidden rounded-lg">
          <Image
            src={file.url || ''}
            alt={file.alternativeText || 'Blog image'}
            width={file.width || 800}
            height={file.height || 600}
            className="h-auto w-full object-cover"
          />
        </div>
        {file.caption && (
          <figcaption className="text-static-content-teritary text-caption-c1 mt-2 text-center italic">
            {file.caption}
          </figcaption>
        )}
      </figure>
    )
  }

  // Video handling
  if (mime.startsWith('video/')) {
    return (
      <figure className="my-base-l w-full">
        <video controls preload="metadata" className="w-full rounded-lg">
          <source src={file.url} type={mime} />
          Your browser does not support the video tag.
        </video>
        {file.caption && (
          <figcaption className="text-static-content-teritary text-caption-c1 mt-2 text-center italic">
            {file.caption}
          </figcaption>
        )}
      </figure>
    )
  }

  // Other files (PDFs, docs, etc.)
  return (
    <a
      href={file.url}
      download
      target="_blank"
      rel="noreferrer"
      className="text-static-content-brand-1 my-base-l block underline hover:no-underline"
    >
      📎 Download file: {file.name || 'Document'}
    </a>
  )
}
