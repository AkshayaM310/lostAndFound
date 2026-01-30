import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Lost from './pages/Lost';
import Found from './pages/Found';
import About from './pages/About';
import ItemForm from './components/ItemForm';
import ItemDetail from './components/ItemDetail';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await axios.get('/api/items');
      console.log('Fetched items:', response.data);
      setItems(response.data);
    } catch (error) {
      console.error('Error fetching items:', error);
    }
  };

  const handleItemAdded = (itemType) => {
    fetchItems();
    setShowForm(false);
    // Navigate to the appropriate page based on item type
    if (itemType === 'lost') {
      setCurrentPage('lost');
    } else if (itemType === 'found') {
      setCurrentPage('found');
    }
  };

  const renderPage = () => {
    if (showForm) return <ItemForm onItemAdded={handleItemAdded} onCancel={() => setShowForm(false)} />;
    if (selectedItem) return <ItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />;
    
    switch(currentPage) {
      case 'home': return <Home items={items} onItemClick={setSelectedItem} />;
      case 'lost': return <Lost items={items.filter(item => item.type === 'lost')} onItemClick={setSelectedItem} onAddItem={() => setShowForm(true)} />;
      case 'found': return <Found items={items.filter(item => item.type === 'found')} onItemClick={setSelectedItem} onAddItem={() => setShowForm(true)} />;
      case 'about': return <About />;
      default: return <Home items={items} onItemClick={setSelectedItem} />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5e6ea' }}>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div style={{ minHeight: 'calc(100vh - 80px)', paddingTop: '2rem' }}>
        {renderPage()}
      </div>
    </div>
  );
}

export default App;