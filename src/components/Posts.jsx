import { useState } from "react";
import { postData } from "../raw-data/post-data";

function Posts() {

  // const [likeCount, setLikeCount] = useState(0);
  const [posts, setPosts] = useState(postData);


  const increaseLikeCount = (postId) => {
    setPosts(prevPosts => 
      prevPosts.map((post) => 
      post.id === postId
        ? {...post, likes: post.likes + 1}
        : post 
      )
    )
  }

  const decreaseLikeCount = (postId) => {
    setPosts(prevPosts => 
      prevPosts.map((post) => 
      post.id === postId
        ? {...post, likes: Math.max(post.likes - 1, 0)}
        : post
      )
    )
  }
  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      <div className="post-list">
       {posts.map((post) => (
         <div className="post-item" key={post.id}>
          <div className="post-header">
            <h2>{post.title}</h2>
            <div className="post-social-media-stats">
              <span className="stats-topic">Likes: </span>
              <span className="post-likes">{post.likes}</span>
            </div>
          </div>
          <p className="post-content">
            {post.content}
          </p>
          <div className="post-actions">
            <button onClick={() => increaseLikeCount(post.id)} className="like-button">Like</button>
            <button onClick={() => decreaseLikeCount(post.id)} className="dislike-button">Dislike</button>
          </div>
        </div>
       ))} 
      </div>
    </div>
  );
}

export default Posts;
