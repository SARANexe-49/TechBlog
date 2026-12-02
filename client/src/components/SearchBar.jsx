import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

// Search box with a suggestion list.
// While the user types, we ask the server for matching article titles.
function SearchBar(props) {
  const [text, setText] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showList, setShowList] = useState(false);
  const navigate = useNavigate();

  // wait 300 ms after the user stops typing, then ask the server
  useEffect(() => {
    const word = text.trim();

    if (word.length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(function () {
      api
        .get('/posts/suggest', { params: { q: word } })
        .then(function (res) {
          setSuggestions(res.data);
        })
        .catch(function (err) {
          console.log(err);
        });
    }, 300);

    // if the user types again before 300 ms, cancel the old timer
    return function () {
      clearTimeout(timer);
    };
  }, [text]);

  function finish() {
    setShowList(false);
    if (props.onDone) {
      props.onDone();
    }
  }

  // Enter key or Search button
  function handleSubmit(e) {
    e.preventDefault();
    const word = text.trim();
    if (word === '') {
      return;
    }
    navigate('/blog?search=' + encodeURIComponent(word));
    setSuggestions([]);
    finish();
  }

  // click on one suggestion
  function openArticle(slug) {
    navigate('/blog/' + slug);
    setText('');
    setSuggestions([]);
    finish();
  }

  function hideListLater() {
    // small delay, otherwise the list disappears before the click is counted
    setTimeout(function () {
      setShowList(false);
    }, 200);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search articles..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onFocus={() => setShowList(true)}
        onBlur={hideListLater}
      />
      <button type="submit">Search</button>

      {showList && suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((item) => (
            <li key={item._id} onClick={() => openArticle(item.slug)}>
              <span className="suggestion-title">{item.title}</span>
              {item.category && <span className="suggestion-category">{item.category.name}</span>}
            </li>
          ))}
          <li className="suggestion-all" onClick={handleSubmit}>
            See all results for "{text.trim()}"
          </li>
        </ul>
      )}
    </form>
  );
}

export default SearchBar;
