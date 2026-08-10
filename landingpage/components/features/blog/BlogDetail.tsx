import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { BlogDetailData, BlogData } from '@/api/blog.api'

interface BlogDetailProps {
  blog: BlogDetailData
  recommendedBlogs?: BlogData[]
}

export function BlogDetail({ blog, recommendedBlogs }: BlogDetailProps) {
  return (
    <div className="bg-static-background-primary min-h-screen">
      <article className="pt-base-7xl px-base-pading gap-base-4xl mb-base-vertical @container container mx-auto flex flex-col">
        {/* Blog Info Container */}
        <div className="gap-base-4xl flex flex-col">
          {/* Ảnh */}
          <div className="relative aspect-[393/157] w-full overflow-hidden rounded-lg">
            <Image
              src={blog.thumbnail}
              alt={blog.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Container chứa nội dung */}
          <div className="gap-base-2xl flex flex-col">
            {/* Date and Title */}
            <div className="gap-base-3xs flex flex-col">
              <time
                dateTime={blog.publishDate}
                className="text-static-content-teritary text-caption-c1 leading-[150%] font-normal"
              >
                {blog.publishDate}
              </time>
              <h1 className="text-static-content-dark text-heading-h4 leading-[120%] font-bold">
                {blog.title}
              </h1>
            </div>

            {/* Nội dung chính (Markdown) */}
            <div className="flex flex-col">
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
                    // H1 trong markdown sẽ tự động hạ cấp xuống H2 để chuẩn hóa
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
                {blog.content}
              </ReactMarkdown>
            </div>
          </div>

          {/* Container chứa author */}
          <div className="gap-base-l flex flex-col">
            <h2 className="text-static-content-dark text-subheading-sh2 leading-[130%] font-bold">
              Written by
            </h2>
            <p className="text-static-content-dark text-paragraph-p leading-[150%] font-normal">
              {blog.authorName}
            </p>
          </div>

          {/* Container chứa tag */}
          <div className="gap-base-l flex flex-col">
            <h2 className="text-static-content-dark text-subheading-sh2 leading-[130%] font-bold">
              Category
            </h2>
            <div className="gap-base-xs flex flex-wrap">
              {blog.categoryName && (
                <Link
                  href={`/blogs?category=${encodeURIComponent(blog.categoryName)}`}
                  className="bg-interaction-action-background-secondary-base hover:bg-interaction-action-background-secondary-hover active:bg-interaction-action-background-secondary-active text-static-content-dark text-button-b2 rounded-[8px] p-2.5 leading-[150%] font-bold transition-colors"
                >
                  {blog.categoryName}
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Recommended Blogs Container (ẩn ở mobile) */}
        {recommendedBlogs && recommendedBlogs.length > 0 && (
          <div className="gap-base-4xl hidden flex-col md:flex">
            <h2 className="text-static-content-dark text-heading-h4 font-bold">
              Recommended Blogs
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {recommendedBlogs.map((b, i) => (
                <div
                  key={i}
                  className="border-static-border-primary rounded-lg border p-4"
                >
                  <div className="relative mb-4 aspect-video w-full overflow-hidden rounded">
                    <Image
                      src={b.thumbnail}
                      alt={b.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-subheading-sh2 text-static-content-dark font-bold">
                    {b.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  )
}
