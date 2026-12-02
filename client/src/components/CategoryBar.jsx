import { Link } from 'react-router-dom';

// row of category buttons. "active" is the slug of the selected category
function CategoryBar(props) {
  const categories = props.categories;
  const active = props.active;

  return (
    <div className="pill-row">
      <Link to="/blog" className={active ? 'pill' : 'pill active'}>
        All
      </Link>

      {categories.map((category) => (
        <Link
          key={category._id}
          to={'/blog?category=' + category.slug}
          className={active === category.slug ? 'pill active' : 'pill'}
        >
          {category.name}
        </Link>
      ))}
    </div>
  );
}

export default CategoryBar;
