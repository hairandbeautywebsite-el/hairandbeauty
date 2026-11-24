import { createFileRoute } from "@tanstack/react-router";

import { HubLayout } from "@/components/hub-site";
import { aboutBlogPosts } from "@/lib/about-content";

export const Route = createFileRoute("/about/blog/$slug")({
  head: ({ params }) => {
    const post = aboutBlogPosts.find((item) => item.slug === params.slug);
    return {
      meta: [
        { title: post ? `${post.title} | Hair & Beauty Creative Hub` : "Article not found | Hair & Beauty Creative Hub" },
        { name: "description", content: post?.description ?? "Explore stories from Hair & Beauty Creative Hub." },
      ],
    };
  },
  component: AboutBlogPostRoute,
});

function AboutBlogPostRoute() {
  const { slug } = Route.useParams();
  const post = aboutBlogPosts.find((item) => item.slug === slug);

  return (
    <HubLayout>
      <main id="main-content" className="hub-blog-article-page">
        {post ? (
          <article className="site-container hub-blog-article">
            <a className="hub-blog-back-link" href="/about">← Back to About</a>
            <p className="eyebrow">{post.category}</p>
            <h1>{post.title}</h1>
            <p className="hub-blog-article-meta">
              <time>{post.date}</time><span aria-hidden="true">·</span><span>{post.author}</span>
            </p>
            <img className="hub-blog-article-image" src={post.image} alt={post.imageAlt} fetchPriority="high" />
            <p className="hub-blog-article-intro">{post.description}</p>
            <div className="hub-blog-article-copy">
              {post.paragraphs.map((paragraph) => (
                <section key={paragraph.heading}>
                  <h2>{paragraph.heading}</h2>
                  <p>{paragraph.body}</p>
                </section>
              ))}
            </div>
            <a className="hub-blog-back-link hub-blog-bottom-link" href="/about">Explore more stories <span aria-hidden="true">→</span></a>
          </article>
        ) : (
          <section className="site-container hub-blog-not-found">
            <h1>Article not found</h1>
            <p>This story may have moved or is no longer available.</p>
            <a className="hub-blog-back-link" href="/about">Return to About</a>
          </section>
        )}
      </main>
    </HubLayout>
  );
}
