import React from 'react'
import { ContentBlock } from '@/api/blog.api'
import { RichTextBlock } from './RichTextBlock'
import { MediaBlock } from './MediaBlock'

interface BlockRendererProps {
  blocks: ContentBlock[]
}

export function BlockRenderer({ blocks }: BlockRendererProps) {
  if (!blocks || blocks.length === 0) return null

  return (
    <div className="flex flex-col">
      {blocks.map((block, index) => {
        switch (block.__component) {
          case 'shared.rich-text':
            return <RichTextBlock key={index} data={block} />
          case 'shared.media':
            return <MediaBlock key={index} data={block} />
          default:
            return null
        }
      })}
    </div>
  )
}
