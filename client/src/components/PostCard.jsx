import { Link } from 'react-router-dom';
import { fileUrl, formatDate } from '../utils';

function PostCard(props) {
  const post = props.post;

  let authorName = '';
  if (post.author) {
    authorName = post.author.name;
  }

  return (
    <article className="card">
      <Link to={'/blog/' + post.slug}>
        {post.featuredImage ? (
          <img src={fileUrl(post.featuredImage)} alt={post.title} loading="lazy" />
        ) : (
          <div className="img-placeholder"></div>
        )}
      </Link>

      <div className="card-body">
        {post.category && (
          <Link to={'/blog?category=' + post.category.slug} className="card-category">
            {post.category.name}
          </Link>
        )}

        <h3>
          <Link to={'/blog/' + post.slug}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>

        <div className="meta">
          {authorName} · {formatDate(post.publishedAt)}
        </div>
      </div>
    </article>
  );
}

export default PostCard;
