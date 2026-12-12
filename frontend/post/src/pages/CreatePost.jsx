import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // 1. Axios import kiya

function CreatePost() {
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      alert('Please select an image!');
      return;
    }

    const formData = new FormData();
    formData.append('caption', caption);
    formData.append('image', image);

    try {
      setLoading(true);
      
      // 2. Fetch ki jagah Axios ka post request
      const response = await axios.post('http://localhost:3000/create-post', formData);

      // Axios response data ko direct 'response.data' mein deta hai
      alert('Post created successfully!');
      navigate('/');
      
    } catch (err) {
      console.error(err);
      // Axios error mein server ka message 'err.response.data.message' mein milta hai
      const errorMsg = err.response?.data?.message || 'Something went wrong!';
      alert('Error: ' + errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h2>Create a New Post</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Caption:</label>
            <input 
              type="text" 
              value={caption} 
              onChange={(e) => setCaption(e.target.value)} 
              placeholder="Write a caption..."
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Select Image:</label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={(e) => setImage(e.target.files[0])} 
              required 
            />
          </div>

          <button 
            type="submit" 
            className="submit-btn"
            disabled={loading}
          >
            {loading ? 'Uploading...' : 'Upload Post'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;