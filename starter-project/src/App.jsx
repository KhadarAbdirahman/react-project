

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MainContent from './components/MainContent';
import footer from './components/footer'; 
import DataList from './components/DataList';

function App() {

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  
  const fetchData = () => {
    setLoading(true);
    setError(null);
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => {
        if (!res.ok) throw Error('Xogta waa la waayay');
        return res.json();
      })
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  };

 
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <Navbar />

      <MainContent onFetch={fetchData} />
      <DataList 
        posts={posts} 
        setPosts={setPosts} 
        loading={loading} 
        error={error} 
        onReload={fetchData} 
      />
      
      <footer />
    </div>
  );
}

export default App;