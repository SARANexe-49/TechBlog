import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api';
import { fileUrl, formatDate, setPageMeta } from '../utils';
import PostCard from '../components/PostCard';

// Looks for every <h2> and <h3> in the article html.
// Gives each one an id, and makes the list for the table of contents.
function makeToc(content) {
  const toc = [];
  let count = 0;

  const html = content.replace(/<(h2|h3)>(.*?)<\/\1>/g, function (match, tag, text) {
    const id = 'section-' + count;
    count = count + 1;
    toc.push({ id: id, text: text.replace(/<[^>]+>/g, ''), level: tag });
    return '<' + tag + ' id="' + id + '">' + text + '</' + tag + '>';
  });

  // images inside the article load only when the reader scrolls to them
  const finalHtml = html.replace(/<img /g, '<img loading="lazy" ');

  return { html: finalHtml, toc: toc };
}

function BlogDetail() {
  const params = useParams();
  const slug = params.slug;

  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  // load the article again whenever the slug in the url changes
  useEffect(() => {
    setData(null);
    setError('');
    window.scrollTo(0, 0);

    api
      .get('/posts/slug/' + slug)
      .then(function (res) {
        setData(res.data);
      })
      .catch(function () {
        setError('Article not found');
      });
  }, [slug]);

  // SEO tags of this article
  useEffect(() => {
    if (data) {
      const post = data.post;
      setPageMeta({
        title: post.seoTitle || post.title,
        description: post.seoDescription || post.excerpt,
        image: fileUrl(post.featuredImage),
        type: 'article',
      });
    }
  }, [data]);

  if (error) {
    return <p className="empty">{error}</p>;
  }
  if (!data) {
    return <p className="empty">Loading...</p>;
  }

  const post = data.post;
  const related = data.related;
  const prev = data.prev;
  const next = data.next;
  const result = makeToc(post.content);

  let authorName = '';
  if (post.author) {
    authorName = post.author.name;
  }

  // social media share links
  const pageUrl = encodeURIComponent(window.location.href);
  const pageTitle = encodeURIComponent(post.title);
  const shareLinks = [
    { name: 'X', link: 'https://twitter.com/intent/tweet?url=' + pageUrl + '&text=' + pageTitle },
    { name: 'LinkedIn', link: 'https://www.linkedin.com/sharing/share-offsite/?url=' + pageUrl },
    { name: 'Facebook', link: 'https://www.facebook.com/sharer/sharer.php?u=' + pageUrl },
    { name: 'WhatsApp', link: 'https://wa.me/?text=' + pageTitle + '%20' + pageUrl },
  ];

  // article schema markup for Google
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: fileUrl(post.featuredImage),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { '@type': 'Person', name: authorName },
    publisher: { '@type': 'Organization', name: 'TechBlog' },
    mainEntityOfPage: window.location.href,
  };

  return (
    <div className="container">
      <script type="application/ld+json">{JSON.stringify(schema)}</script>

      <article className="article">
        {post.category && (
          <Link to={'/blog?category=' + post.category.slug} className="card-category">
            {post.category.name}
          </Link>
        )}

        <h1>{post.title}</h1>

        <div className="meta">
          By {authorName} · {formatDate(post.publishedAt)} · {post.readingTime} min read
        </div>

        {post.featuredImage && (
          <img className="article-image" src={fileUrl(post.featuredImage)} alt={post.title} />
        )}

        {/* table of contents, only when the article has 3 or more headings */}
        {result.toc.length >= 3 && (
          <nav className="toc">
            <h4>Table of Contents</h4>
            <ul>
              {result.toc.map((item) => (
                <li key={item.id} className={item.level === 'h3' ? 'toc-sub' : ''}>
                  <a href={'#' + item.id}>{item.text}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="article-content" dangerouslySetInnerHTML={{ __html: result.html }}></div>

        {/* tags */}
        {post.tags.length > 0 && (
          <div className="tags">
            {post.tags.map((tag) => (
              <Link key={tag._id} to={'/blog?tag=' + tag.slug} className="tag">
                #{tag.name}
              </Link>
            ))}
          </div>
        )}

        {/* share buttons */}
        <div className="share">
          <strong>Share:</strong>
          {shareLinks.map((item) => (
            <a key={item.name} href={item.link} target="_blank" rel="noreferrer">
              {item.name}
            </a>
          ))}
        </div>

        {/* about the author */}
        {post.author && post.author.bio && (
          <div className="author-box">
            <strong>{post.author.name}</strong>
            <p>{post.author.bio}</p>
          </div>
        )}

        {/* previous and next article */}
        <div className="prev-next">
          {prev ? (
            <Link to={'/blog/' + prev.slug}>
              <small>← Previous</small>
              <span>{prev.title}</span>
            </Link>
          ) : (
            <div></div>
          )}

          {next ? (
            <Link to={'/blog/' + next.slug} className="next">
              <small>Next →</small>
              <span>{next.title}</span>
            </Link>
          ) : (
            <div></div>
          )}
        </div>
      </article>

      {/* related articles */}
      {related.length > 0 && (
        <section className="related">
          <h2 className="section-title">Related Articles</h2>
          <div className="grid grid-3">
            {related.map((item) => (
              <PostCard key={item._id} post={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default BlogDetail;
