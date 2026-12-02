import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import { fileUrl } from '../utils';

// empty values of the form (used for a new post)
const emptyForm = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  featuredImage: '',
  author: '',
  category: '',
  tags: [],
  status: 'draft',
  scheduledAt: '',
  isFeatured: false,
  seoTitle: '',
  seoDescription: '',
};

// date from the database -> value that <input type="datetime-local"> understands
function toInputDate(date) {
  const d = new Date(date);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

function PostForm() {
  const params = useParams();
  const id = params.id; // id is there only when we are editing
  const navigate = useNavigate();
  const contentRef = useRef(null);

  const [form, setForm] = useState(emptyForm);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // load the dropdown data, and the post itself when we are editing
  useEffect(() => {
    api.get('/categories').then(function (res) {
      setCategories(res.data);
    });
    api.get('/tags').then(function (res) {
      setTags(res.data);
    });
    api.get('/authors').then(function (res) {
      setAuthors(res.data);
    });

    if (id) {
      api
        .get('/posts/admin/' + id)
        .then(function (res) {
          const post = res.data;
          const loaded = Object.assign({}, emptyForm, post);
          loaded.author = post.author || '';
          loaded.category = post.category || '';
          loaded.scheduledAt = post.scheduledAt ? toInputDate(post.scheduledAt) : '';
          setForm(loaded);
        })
        .catch(function () {
          setError('Could not load the post');
        });
    }
  }, [id]);

  // one function for all text boxes, dropdowns and the checkbox
  function handleChange(e) {
    const name = e.target.name;
    let value = e.target.value;
    if (e.target.type === 'checkbox') {
      value = e.target.checked;
    }
    setForm({ ...form, [name]: value });
  }

  // tick or untick one tag
  function toggleTag(tagId) {
    let selected = [];
    if (form.tags.includes(tagId)) {
      selected = form.tags.filter(function (t) {
        return t !== tagId;
      });
    } else {
      selected = form.tags.concat([tagId]);
    }
    setForm({ ...form, tags: selected });
  }

  // uploads one image to the server and gives back its url
  function uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);

    return api.post('/upload', formData).then(function (res) {
      return res.data.url;
    });
  }

  function showUploadError(err) {
    let message = 'Image upload failed';
    if (err.response && err.response.data) {
      message = err.response.data.message;
    }
    setError(message);
  }

  function handleFeaturedUpload(e) {
    const file = e.target.files[0];
    if (!file) {
      return;
    }

    uploadImage(file)
      .then(function (url) {
        setForm(function (old) {
          return { ...old, featuredImage: url };
        });
      })
      .catch(showUploadError);
  }

  // puts text at the cursor in the content box
  // if some text is selected, it is kept between "before" and "after"
  function insertText(before, after) {
    const box = contentRef.current;
    const start = box.selectionStart;
    const end = box.selectionEnd;
    const closing = after || '';

    setForm(function (old) {
      const text = old.content;
      const newContent =
        text.slice(0, start) + before + text.slice(start, end) + closing + text.slice(end);
      return { ...old, content: newContent };
    });
  }

  function handleContentImage(e) {
    const file = e.target.files[0];
    if (!file) {
      return;
    }
    const input = e.target;

    uploadImage(file)
      .then(function (url) {
        insertText('<img src="' + fileUrl(url) + '" alt="describe the image" />');
        input.value = '';
      })
      .catch(showUploadError);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);

    let request = null;
    if (id) {
      request = api.put('/posts/' + id, form);
    } else {
      request = api.post('/posts', form);
    }

    request
      .then(function () {
        navigate('/admin');
      })
      .catch(function (err) {
        let message = 'Could not save the post';
        if (err.response && err.response.data) {
          message = err.response.data.message;
        }
        setError(message);
        setSaving(false);
      });
  }

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <div className="admin-head">
        <h1>{id ? 'Edit Post' : 'New Post'}</h1>
        <button type="submit" className="btn" disabled={saving}>
          {saving ? 'Saving...' : 'Save Post'}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="form-layout">
        {/* left side: title and content */}
        <div>
          <label>Title</label>
          <input type="text" name="title" value={form.title} onChange={handleChange} required />

          <label>Short description (excerpt)</label>
          <textarea name="excerpt" rows="3" value={form.excerpt} onChange={handleChange}></textarea>

          <label>Article content (HTML)</label>
          <div className="toolbar">
            <button type="button" onClick={() => insertText('<h2>', '</h2>')}>
              H2
            </button>
            <button type="button" onClick={() => insertText('<h3>', '</h3>')}>
              H3
            </button>
            <button type="button" onClick={() => insertText('<p>', '</p>')}>
              Paragraph
            </button>
            <button type="button" onClick={() => insertText('<strong>', '</strong>')}>
              Bold
            </button>
            <button type="button" onClick={() => insertText('<a href="https://">', '</a>')}>
              Link
            </button>
            <button type="button" onClick={() => insertText('<ul>\n<li>', '</li>\n</ul>')}>
              List
            </button>
            <button type="button" onClick={() => insertText('<pre><code>', '</code></pre>')}>
              Code
            </button>
            <button
              type="button"
              onClick={() =>
                insertText(
                  '<table>\n<thead><tr><th>Heading</th><th>Heading</th></tr></thead>\n<tbody><tr><td>Cell</td><td>Cell</td></tr></tbody>\n</table>'
                )
              }
            >
              Table
            </button>
            <button
              type="button"
              onClick={() =>
                insertText('<iframe src="https://www.youtube.com/embed/VIDEO_ID" allowfullscreen></iframe>')
              }
            >
              Video
            </button>
            <button
              type="button"
              onClick={() => insertText('<img src="/images/FILE_NAME.jpg" alt="describe the image" />')}
            >
              Image Path
            </button>
            <label className="upload-btn">
              Upload Image
              <input type="file" accept="image/*" onChange={handleContentImage} hidden />
            </label>
          </div>

          <textarea
            ref={contentRef}
            name="content"
            rows="18"
            value={form.content}
            onChange={handleChange}
            className="content-box"
          ></textarea>
        </div>

        {/* right side: settings */}
        <div className="side-box">
          <label>Status</label>
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="scheduled">Scheduled</option>
          </select>

          {form.status === 'scheduled' && (
            <div>
              <label>Publish on</label>
              <input type="datetime-local" name="scheduledAt" value={form.scheduledAt} onChange={handleChange} />
            </div>
          )}

          <label className="checkbox">
            <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} />
            Featured article
          </label>

          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>

          <label>Author</label>
          <select name="author" value={form.author} onChange={handleChange}>
            <option value="">Select author</option>
            {authors.map((a) => (
              <option key={a._id} value={a._id}>
                {a.name}
              </option>
            ))}
          </select>

          <label>Tags</label>
          <div className="tag-list">
            {tags.map((t) => (
              <label key={t._id} className="checkbox">
                <input type="checkbox" checked={form.tags.includes(t._id)} onChange={() => toggleTag(t._id)} />
                {t.name}
              </label>
            ))}
            {tags.length === 0 && <small>No tags yet. Add them from the Tags page.</small>}
          </div>

          <label>Featured image</label>
          {form.featuredImage && <img className="preview" src={fileUrl(form.featuredImage)} alt="preview" />}
          <input type="file" accept="image/*" onChange={handleFeaturedUpload} />

          <label>Or type image path / link</label>
          <input
            type="text"
            name="featuredImage"
            placeholder="/images/full-stack-blog.jpg"
            value={form.featuredImage}
            onChange={handleChange}
          />

          <h3>SEO</h3>
          <label>SEO title</label>
          <input type="text" name="seoTitle" value={form.seoTitle} onChange={handleChange} />

          <label>Meta description</label>
          <textarea name="seoDescription" rows="3" value={form.seoDescription} onChange={handleChange}></textarea>

          <label>URL slug</label>
          <input
            type="text"
            name="slug"
            placeholder="created from the title if empty"
            value={form.slug}
            onChange={handleChange}
          />
        </div>
      </div>
    </form>
  );
}

export default PostForm;
