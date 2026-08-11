import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { ContentBlock } from '@/api/blog.api'

interface RichTextBlockProps {
  data: ContentBlock
}

export function RichTextBlock({ data }: RichTextBlockProps) {
  if (data.__component !== 'shared.rich-text' || !data.body) return null

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw]}
      components={{
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        p: ({ node: _node, ...props }) => (
          <p
            className="text-static-content-secondary text-paragraph-p mb-base-l leading-[150%] font-normal"
            {...props}
          />
        ),
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        h1: ({ node: _node, ...props }) => (
          <h2
            className="text-static-content-dark text-subheading-sh1 mb-base-3xs mt-base-l leading-[130%] font-bold"
            {...props}
          />
        ),
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        h2: ({ node: _node, ...props }) => (
          <h2
            className="text-static-content-dark text-subheading-sh1 mb-base-3xs mt-base-l leading-[130%] font-bold"
            {...props}
          />
        ),
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        h3: ({ node: _node, ...props }) => (
          <h3
            className="text-static-content-dark text-subheading-sh2 mb-base-3xs mt-base-l leading-[130%] font-bold"
            {...props}
          />
        ),
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        h4: ({ node: _node, ...props }) => (
          <h4
            className="text-static-content-dark text-subheading-sh3 mb-base-3xs mt-base-l leading-[130%] font-bold"
            {...props}
          />
        ),
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        h5: ({ node: _node, ...props }) => (
          <h5
            className="text-static-content-dark text-subheading-sh4 mb-base-3xs mt-base-l leading-[130%] font-bold"
            {...props}
          />
        ),
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        h6: ({ node: _node, ...props }) => (
          <h6
            className="text-static-content-dark text-paragraph-p mb-base-3xs mt-base-l leading-[130%] font-bold"
            {...props}
          />
        ),
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        ul: ({ node: _node, ...props }) => (
          <ul
            className="text-static-content-secondary text-paragraph-p mb-base-l list-disc pl-6 leading-[150%] font-normal"
            {...props}
          />
        ),
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        ol: ({ node: _node, ...props }) => (
          <ol
            className="text-static-content-secondary text-paragraph-p mb-base-l list-decimal pl-6 leading-[150%] font-normal"
            {...props}
          />
        ),
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        a: ({ node: _node, ...props }) => (
          <a
            className="text-static-content-brand-1 underline hover:no-underline"
            {...props}
          />
        ),
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        blockquote: ({ node: _node, ...props }) => (
          <blockquote
            className="border-static-border-primary text-static-content-secondary mb-base-l border-l-4 pl-4 italic"
            {...props}
          />
        ),
      }}
    >
      {data.body as string}
    </ReactMarkdown>
  )
}
