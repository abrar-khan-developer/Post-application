import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 2. Axios get request
    axios.get('http://localhost:3000/posts')
      .then((res) => {
        const data = res.data;
        setPosts(Array.isArray(data) ? data : data.post || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching posts:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="loading-text">Loading posts...</p>;

  return (
    <div className="page-container">
      <h2 className="feed-heading">All Posts</h2>
      {posts.length === 0 ? (
        <p className="empty-text">No posts found. Create one!</p>
      ) : (
        posts.map((post, index) => (
          <div key={index} className="post-card">
           
            <div className="post-image-container">
              <img 
                src={post.image} 
                alt="Post" 
                className="post-image" 
              />
            </div>

             <p className="post-caption">{post.caption}</p>
             
          </div>
        ))
      )}
    </div>
  );
}

export default Feed;