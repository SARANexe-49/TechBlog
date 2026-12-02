import { useState, useEffect } from 'react';
import api from '../api';

// This one page is used for Categories, Tags and Authors.
// "endpoint" tells which API to call, "hasBio" shows the bio box (only for authors).
function ManageList(props) {
  const endpoint = props.endpoint;

  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  function loadItems() {
    api
      .get('/' + endpoint)
      .then(function (res) {
        setItems(res.data);
      })
      .catch(function (err) {
        console.log(err);
      });
  }

  useEffect(() => {
    loadItems();
  }, [endpoint]);

  function resetForm() {
    setName('');
    setBio('');
    setEditingId(null);
  }

  function showError(err) {
    let message = 'Something went wrong';
    if (err.response && err.response.data) {
      message = err.response.data.message;
    }
    setError(message);
  }

  // add a new item, or update when we are editing
  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const body = { name: name, bio: bio };

    if (editingId) {
      api
        .put('/' + endpoint + '/' + editingId, body)
        .then(function () {
          resetForm();
          loadItems();
        })
        .catch(showError);
    } else {
      api
        .post('/' + endpoint, body)
        .then(function () {
          resetForm();
          loadItems();
        })
        .catch(showError);
    }
  }

  function handleEdit(item) {
    setEditingId(item._id);
    setName(item.name);
    setBio(item.bio || '');
  }

  function handleDelete(id) {
    const sure = window.confirm('Are you sure you want to delete?');
    if (!sure) {
      return;
    }

    api
      .delete('/' + endpoint + '/' + id)
      .then(function () {
        loadItems();
      })
      .catch(function (err) {
        let message = 'Delete failed';
        if (err.response && err.response.data) {
          message = err.response.data.message;
        }
        alert(message);
      });
  }

  return (
    <div>
      <h1>{props.title}</h1>

      <form className="inline-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />

        {props.hasBio && (
          <input type="text" placeholder="Short bio" value={bio} onChange={(e) => setBio(e.target.value)} />
        )}

        <button type="submit" className="btn">
          {editingId ? 'Update' : 'Add'}
        </button>

        {editingId && (
          <button type="button" className="btn btn-light" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      {error && <p className="error">{error}</p>}

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            {props.hasBio && <th>Bio</th>}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              <td>{item.name}</td>
              {props.hasBio && <td>{item.bio}</td>}
              <td className="actions">
                <button onClick={() => handleEdit(item)}>Edit</button>
                <button onClick={() => handleDelete(item._id)}>Delete</button>
              </td>
            </tr>
          ))}

          {items.length === 0 && (
            <tr>
              <td colSpan="3" className="empty">
                Nothing added yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ManageList;
