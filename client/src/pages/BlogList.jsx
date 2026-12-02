import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../api';
import { setPageMeta } from '../utils';
import PostCard from '../components/PostCard';
import CategoryBar from '../components/CategoryBar';
import Pagination from '../components/Pagination';

function BlogList() {
  // the filters are kept in the url, like /blog?category=cloud-computing&search=aws&page=2
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const category = searchParams.get('category') || '';
  const tag = searchParams.get('tag') || '';
  const search = searchParams.get('search') || '';

  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [topics, setTopics] = useState([]);
  const [popular, setPopular] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // these three are needed only one time
  // (topics and popular articles are shown when the search has no results)
  useEffect(() => {
    api
      .get('/categories')
      .then(function (res) {
        setCategories(res.data);
      })
      .catch(function (err) {
        console.log(err);
      });

    api
      .get('/tags/trending')
      .then(function (res) {
        setTopics(res.data);
      })
      .catch(function (err) {
        console.log(err);
      });

    api
      .get('/posts', { params: { sort: 'popular', limit: 3 } })
      .then(function (res) {
        setPopular(res.data.posts);
      })
      .catch(function (err) {
        console.log(err);
      });
  }, []);

  // the articles are loaded again whenever page, category, tag or search changes
  useEffect(() => {
    setPageMeta({
      title: 'All Articles - TechBlog',
      description: 'Browse all technology articles, tutorials and industry updates.',
    });

    setLoading(true);
    api
      .get('/posts', {
        params: { page: page, limit: 9, category: category, tag: tag, search: search },
      })
      .then(function (res) {
        setPosts(res.data.posts);
        setTotalPages(res.data.totalPages);
        setTotal(res.data.total);
        setLoading(false);
      })
      .catch(function (err) {
        console.log(err);
        setLoading(false);
      });

    window.scrollTo(0, 0);
  }, [page, category, tag, search]);

  // when the user clicks a page number, keep the other filters and change only the page
  function changePage(newPage) {
    const params = {};
    if (category) {
      params.category = category;
    }
    if (tag) {
      params.tag = tag;
    }
    if (search) {
      params.search = search;
    }
    params.page = newPage;
    setSearchParams(params);
  }

  // heading of the page
  let heading = 'All Articles';
  if (search) {
    heading = 'Search results for "' + search + '"';
  } else if (tag) {
    heading = 'Topic: #' + tag.replace(/-/g, ' ');
  } else if (category) {
    for (let i = 0; i < categories.length; i++) {
      if (categories[i].slug === category) {
        heading = categories[i].name;
      }
    }
  }

  return (
    <div className="container">
      <h1 className="page-title">{heading}</h1>

      <CategoryBar categories={categories} active={category} />

      {loading && <p className="empty">Loading...</p>}

      {!loading && posts.length > 0 && (
        <p className="result-count">
          {total} {total === 1 ? 'article' : 'articles'} found
        </p>
      )}

      {/* articles */}
      {!loading && posts.length > 0 && (
        <div className="grid grid-3">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}

      {/* nothing found */}
      {!loading && posts.length === 0 && (
        <div className="no-results">
          <h2>No articles found</h2>

          {search ? (
            <p>We could not find anything for "{search}".</p>
          ) : (
            <p>There are no articles here yet.</p>
          )}

          <p>You can try these:</p>
          <ul>
            <li>Check the spelling of your keyword</li>
            <li>Use a shorter or more general word, like "react" or "security"</li>
            <li>Open one of the topics below</li>
          </ul>

          <h3>Popular topics</h3>
          <div className="pill-row">
            {topics.map((topic) => (
              <Link key={topic._id} to={'/blog?tag=' + topic.slug} className="pill">
                #{topic.name}
              </Link>
            ))}
          </div>

          <Link to="/blog" className="btn">
            Show all articles
          </Link>

          <h3>Popular articles</h3>
          <div className="grid grid-3">
            {popular.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={changePage} />
    </div>
  );
}

export default BlogList;
