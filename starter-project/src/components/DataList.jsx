import { useState, useEffect } from 'react';

export default function DataList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Shaqada xogta keenta
  const fetchData = () => {
    setLoading(true);
    setError(null);
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        setError("Cillad ayaa dhacday!");
        setLoading(false);
      });
  };


  useEffect(() => {
    fetchData();
  }, []);

 
  const updateFirstTwo = () => {
    const updated = posts.map((item, index) => {
      if (index === 0 || index === 1) {
        return { ...item, title: item.title + " - Updated" };
      }
      return item;
    });
    setPosts(updated);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={fetchData}>Reload Data</button>
      <button onClick={updateFirstTwo} style={{ marginLeft: '10px' }}>Update First Two Rows</button>
      
      <table border="1" style={{ marginTop: '20px', width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
          </tr>
        </thead>
        <tbody>
          {posts.slice(0, 10).map(post => ( 
            
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}