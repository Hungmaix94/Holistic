import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { blogPosts, type BlogPost } from './constants'
import styles from './BlogHighlight.module.css'

function Post({
  children,
  className,
  post,
}: {
  children: ReactNode
  className: string
  post: BlogPost
}) {
  return post.href ? (
    <Link className={className} href={post.href}>
      {children}
    </Link>
  ) : (
    <article className={className}>{children}</article>
  )
}

export function BlogHighlight() {
  const [featuredPost, ...supportingPosts] = blogPosts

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
          Blog <span>Highlight</span>
        </h2>
        <p>
          We&apos;re a community of people who believe that everyone deserves to
          enjoy life, every single day.
        </p>
      </div>

      <div className={styles.content}>
        <Post className={styles.featured} post={featuredPost}>
          <div className={styles.featuredImage}>
            <Image
              alt={featuredPost.title}
              fill
              priority
              sizes="(max-width: 767px) calc(100vw - 30px), 670px"
              src={featuredPost.image}
            />
          </div>
          <div className={styles.featuredCopy}>
            <div>
              <h3>{featuredPost.title}</h3>
              <p>{featuredPost.excerpt}</p>
            </div>
            <time dateTime="2025-11-21">{featuredPost.date}</time>
          </div>
        </Post>

        <div className={styles.supportingPosts}>
          {supportingPosts.map(post => (
            <Post className={styles.supportingPost} key={post.id} post={post}>
              <div className={styles.supportingImage}>
                <Image alt={post.title} fill sizes="167px" src={post.image} />
              </div>
              <div className={styles.supportingCopy}>
                <h3>{post.title}</h3>
                <time dateTime="2025-11-21">{post.date}</time>
              </div>
            </Post>
          ))}
        </div>
      </div>
    </section>
  )
}
