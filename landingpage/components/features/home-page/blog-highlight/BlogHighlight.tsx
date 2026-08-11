import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import type { BlogPost } from './constants'
import styles from './BlogHighlight.module.css'

export interface BlogHighlightSection {
  title: string
  highlight: string
  description: string
}

interface BlogHighlightProps {
  section: BlogHighlightSection
  blogs: readonly BlogPost[]
}

function Post({
  children,
  className,
  post,
}: {
  children: ReactNode
  className: string
  post: BlogPost
}) {
  // combine existing class with tailwind utility classes for hover effects
  const combinedClassName = `${className} group cursor-pointer block`

  return (
    <Link className={combinedClassName} href={`/blogs/${post.slug || post.id}`}>
      {children}
    </Link>
  )
}

export function BlogHighlight({ section, blogs }: BlogHighlightProps) {
  if (!blogs || blogs.length === 0) return null
  const [featuredPost, ...supportingPosts] = blogs

  return (
    <section
      className={styles.section}
      data-scroll-reveal
      data-visual-section="blog"
      id="blog"
      aria-labelledby="blog-title"
    >
      <div className={styles.header}>
        <h2 id="blog-title">
          {section.title} <span>{section.highlight}</span>
        </h2>
        <p>{section.description}</p>
      </div>

      <div className={styles.content}>
        <Post className={styles.featured} post={featuredPost}>
          <div className={styles.featuredImage}>
            <Image
              alt={featuredPost.title}
              fill
              priority
              sizes="(max-width: 767px) calc(100vw - 30px), 670px"
              src={featuredPost.thumbnail}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className={styles.featuredCopy}>
            <div>
              <h3
                className="group-hover:text-primary transition-colors duration-300"
                dangerouslySetInnerHTML={{ __html: featuredPost.title }}
              />
              <p>{featuredPost.contentPreview}</p>
            </div>
            <time dateTime={featuredPost.publishDateIso}>
              {featuredPost.publishDate}
            </time>
          </div>
        </Post>

        <div className={styles.supportingPosts}>
          {supportingPosts.map(post => (
            <Post className={styles.supportingPost} key={post.id} post={post}>
              <div className={styles.supportingImage}>
                <Image
                  alt={post.title}
                  fill
                  sizes="167px"
                  src={post.thumbnail}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className={styles.supportingCopy}>
                <h3
                  className="group-hover:text-primary line-clamp-2 transition-colors duration-300"
                  dangerouslySetInnerHTML={{ __html: post.title }}
                />
                <time dateTime={post.publishDateIso}>{post.publishDate}</time>
              </div>
            </Post>
          ))}
        </div>
      </div>
    </section>
  )
}
