import React, { useState, useEffect } from 'react';
import { getItems, addItem, borrowItem } from './api';

const App = () => {
  const [items, setItems] = useState([]);
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: '', description: '' });

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    const res = await getItems();
    setItems(res.data);
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    await addItem({ ...form, owner: user._id });
    setForm({ name: '', description: '' });
    loadItems();
  };

  const handleBorrow = async (itemId) => {
    await borrowItem(itemId, user._id);
    loadItems();
  };

  return (
    <div>
      <h1>Community Resource Sharing</h1>
      {user && (
        <form onSubmit={handleAddItem}>
          <input
            placeholder="Item name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
          />
          <button type="submit">Add Item</button>
        </form>
      )}
      <ul>
        {items.map(item => (
          <li key={item._id}>
            <b>{item.name}</b> - {item.description}
            {item.available ? (
              <button onClick={() => handleBorrow(item._id)}>Borrow</button>
            ) : (
              <span> Borrowed by {item.borrower?.name || 'someone'}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
