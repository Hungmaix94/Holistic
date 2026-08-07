import Image from 'next/image'
import Link from 'next/link'

import { blogPosts } from '@/components/features/home-page/blog-highlight/constants'

import styles from './BlogDetail.module.css'

const articles = [
  {
    title: 'What Does an NDIS Support Coordinator Actually Do?',
    body: 'At its core, NDIS Support Coordination is about turning a plan into real, usable support. This includes helping participants understand their funding categories, core, capacity building and capital supports, connecting them with allied health professionals, community groups and mainstream services, negotiating service agreements with providers, and making sure supports are delivered consistently and safely. A capable Support Coordinator also helps resolve issues when a provider is not the right fit, and builds participants’ own skills and confidence so they rely less on coordination over time. At HolisticVN, our coordinators keep a close eye on how a plan is tracking, so adjustments can be made well before a plan review rather than at the last minute, and unused funding does not simply expire unnoticed.',
  },
  {
    title: 'Why Person-Centred Planning Matters',
    body: 'Two participants with the same disability diagnosis can have completely different goals, routines and family circumstances, which is why a one-size-fits-all approach to disability support rarely works. Our lifestyle-first, person-centred philosophy means every relationship starts with listening: what does a good day look like for you, what are you working towards this year, and what has not worked with previous providers? From there, we shape supports around the person rather than fitting the person into a standard service package. This approach is at the heart of genuinely holistic NDIS support, one that considers a participant’s health, relationships, culture and long-term goals together, not as separate boxes to tick.',
  },
  {
    title: 'Choosing an Independent, Community-Connected NDIS Provider',
    body: 'Independent NDIS providers are not tied to a single parent organisation or a narrow panel of internal services, which means recommendations are based on what genuinely suits the participant rather than internal targets or referral quotas. For many Vietnamese families across Sydney, having a coordinator who speaks the language and understands cultural context also removes a huge barrier: questions can be asked freely, terms can be explained properly, and nothing gets lost in translation. It is one of the reasons HolisticVN was built as a community-driven, autism-friendly disability support service from day one, rather than a generic, one-size-fits-all provider.',
  },
] as const

const founders = blogPosts.slice(1)

export default function BlogDetailPage() {
  return (
    <main className={styles.page} id="main-content">
      <section className={styles.content}>
        <Image
          alt="NDIS support coordinator speaking with a participant"
          className={styles.hero}
          height={507}
          priority
          src="/holistic/blog/ndis-mental-wellbeing.jpg"
          width={1170}
        />
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span className={styles.separator} aria-hidden="true">
            /
          </span>
          <span aria-current="page">
            Navigating NDIS &amp; Mental Wellbeing
          </span>
        </nav>
        <article className={styles.article}>
          <div className={styles.articleHeader}>
            <time dateTime="2025-11-21">21 NOVEMBER 2025</time>
            <h1>
              Understanding NDIS Support: How the Right Coordinator Makes All
              the Difference
            </h1>
          </div>
          <p>
            Navigating the National Disability Insurance Scheme (NDIS) can feel
            overwhelming, especially when you are trying to understand funding
            categories, service agreements, and which NDIS providers are the
            right fit for your goals. For many participants and families across
            Sydney, the first real turning point is finding an NDIS Support
            Coordinator who does more than manage paperwork. A good coordinator
            walks alongside you, translates the system into plain language, and
            helps you build a support network that actually works for your
            everyday life, not just what looks good on paper. Whether you are
            new to the NDIS or have had a plan for years, understanding what
            quality support coordination looks like can save you time, stress,
            and unused funding.
          </p>
          <div className={styles.articleSections}>
            {articles.map(article => (
              <section key={article.title}>
                <h2>{article.title}</h2>
                <p>{article.body}</p>
              </section>
            ))}
            <section>
              <h2>
                Frequently Asked Questions About NDIS Support Coordination
              </h2>
              <p>
                Do I need Support Coordination funding in my plan to access this
                service? Most participants need Support Coordination included in
                their NDIS plan, though some short-term coordination assistance
                can be arranged separately, and our team can help you check what
                applies to your plan. Can I change my NDIS Support Coordinator
                if I am not happy with my current one? Yes, participants are
                free to choose and change providers, including Support
                Coordinators, at any time. Do you support NDIS participants
                outside Kensington and Fairfield West? Our team supports
                participants across greater Sydney, with a particular focus on
                culturally and linguistically diverse communities.
              </p>
              <p>
                If you or a family member are about to start an NDIS plan, or
                feel like your current disability support services are not quite
                hitting the mark, our NDIS Support Coordination team is happy to
                have an obligation-free conversation about what better support
                could look like for your family.
              </p>
            </section>
          </div>
          <div className={styles.author}>
            <h2>Written by</h2>
            <p>Antony Nguyen</p>
          </div>
          <div className={styles.category}>
            <h2>Category</h2>
            <div>
              {['Holistic', 'Blog', 'Detail'].map(category => (
                <span key={category}>{category}</span>
              ))}
            </div>
          </div>
        </article>
      </section>
      <section className={styles.founders} aria-labelledby="founders-title">
        <h2 id="founders-title">Founders corner</h2>
        <div className={styles.foundersViewport}>
          <div className={styles.foundersTrack}>
            {[0, 1, 2].map(copy => (
              <div
                aria-hidden={copy === 1 ? undefined : true}
                className={styles.foundersSet}
                key={copy}
              >
                {founders.map(founder => (
                  <article key={founder.id}>
                    <Image
                      alt=""
                      height={242}
                      sizes="370px"
                      src={founder.image}
                      width={370}
                    />
                    <h3>{founder.title}</h3>
                    <time dateTime="2025-11-21">{founder.date}</time>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className={styles.pagination} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </section>
    </main>
  )
}
