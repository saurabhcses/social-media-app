import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './PostCard.module.css';

const PostCard = ({ post }) => {
  const navigate = useNavigate();
  const MAX_TITLE_LENGTH = 25;
  const MAX_BODY_LENGTH = 60;

  const truncatedTitle = post.title.length > MAX_TITLE_LENGTH 
    ? `${post.title.substring(0, MAX_TITLE_LENGTH)}...` 
    : post.title;

  const truncatedBody = post.body.length > MAX_BODY_LENGTH
    ? `${post.body.substring(0, MAX_BODY_LENGTH).replace(/\n/g, ' ')}... Read More`
    : post.body.replace(/\n/g, ' ');

  return (
    <div 
      className={styles.card}
      onClick={() => navigate(`/item/${post.id}`)}
    >
      <img 
        src={post.imgSrc} 
        alt={post.title} 
        className={styles.cardImage}
        onError={(e) => {
          e.target.src = `https://picsum.photos/200/300?random=${post.id}`;
        }}
      />
      <div className={styles.cardContent}>
        <p className={styles.userId}>User ID: {post.userId}</p>
        <h3 className={styles.title}>Title: {truncatedTitle}</h3>
        <p className={styles.body}>{truncatedBody}</p>
      </div>
    </div>
  );
};

export default PostCard;
