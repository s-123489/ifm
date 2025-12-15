import React, { useState } from 'react';

const Comments = () => {
  const [comments, setComments] = useState([
    { id: 1, user: '用户1', text: '这个应用很棒！', time: '刚刚' }
  ]);
  const [newComment, setNewComment] = useState('');

  const addComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        user: '当前用户',
        text: newComment,
        time: '刚刚'
      };
      setComments([...comments, comment]);
      setNewComment('');
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>评论系统</h2>
      
      <form onSubmit={addComment} style={{ marginBottom: '2rem' }}>
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="写下您的评论..."
          rows="3"
          style={{ width: '100%', padding: '8px', marginBottom: '1rem' }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>
          发布评论
        </button>
      </form>
      
      <div>
        {comments.map(comment => (
          <div key={comment.id} style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem', borderRadius: '4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <strong>{comment.user}</strong>
              <span style={{ color: '#666' }}>{comment.time}</span>
            </div>
            <p>{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Comments;