import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FoundersCornerCarousel } from './FoundersCornerCarousel'
import { BlockRenderer } from './blocks/BlockRenderer'
import { BlogDetailData, BlogData } from '@/api/blog.api'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

interface BlogDetailProps {
  blog: BlogDetailData
  recommendedBlogs?: BlogData[]
}

export function BlogDetail({ blog, recommendedBlogs }: BlogDetailProps) {
  return (
    <div className="bg-static-background-primary min-h-screen">
      <article className="pt-base-7xl px-base-pading md:px-base-5xl lg:px-base-7xl xl:px-base-pading gap-base-4xl @container container mx-auto flex flex-col">
        {/* Blog Info Container */}
        <div className="gap-base-4xl flex flex-col">
          {/* Ảnh */}
          <div className="rounded-m relative aspect-[393/157] w-full overflow-hidden rounded-tr-xl">
            <Image
              src={blog.thumbnail}
              alt={blog.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Breadcrumb (Desktop) */}
          <div className="hidden md:block md:px-[53px] lg:px-[71px] xl:px-[89px]">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/blogs">Blog list</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{blog.title}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Container chứa nội dung */}
          <div className="gap-base-2xl flex flex-col md:px-[53px] lg:px-[71px] xl:px-[89px]">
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

            {/* Nội dung chính */}
            <div className="flex flex-col">
              <BlockRenderer blocks={blog.content} />
            </div>
          </div>

          {/* Container chứa author */}
          <div className="gap-base-l flex flex-col md:px-[53px] lg:px-[71px] xl:px-[89px]">
            <h2 className="text-static-content-dark text-subheading-sh2 leading-[130%] font-bold">
              Written by
            </h2>
            <p className="text-static-content-dark text-paragraph-p leading-[150%] font-normal">
              {blog.authorName}
            </p>
          </div>

          {/* Container chứa tag */}
          <div className="gap-base-l flex flex-col md:px-[53px] lg:px-[71px] xl:px-[89px]">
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
      </article>
      {/* Recommended Blogs Container (ẩn ở mobile) */}
      {recommendedBlogs && recommendedBlogs.length > 0 && (
        <article className="md:px-base-5xl lg:px-base-7xl xl:px-base-pading gap-base-4xl @container container mx-auto hidden flex-col md:my-[106px] md:flex lg:my-[142px] xl:my-[177px]">
          <h2 className="text-static-content-dark text-heading-h4 font-bold">
            Founders Corner
          </h2>
          <FoundersCornerCarousel blogs={recommendedBlogs} />
        </article>
      )}
    </div>
  )
}
