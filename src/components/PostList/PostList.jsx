import React from 'react';
import { useSelector } from 'react-redux';
import { selectAllPosts, getPostsStatus, getPostsError } from '../../store/posts/postsSlice';
import PostCard from '../PostCard/PostCard';
import styles from './PostList.module.css';

const PostList = () => {
  const posts = useSelector(selectAllPosts);
  const status = useSelector(getPostsStatus);
  const error = useSelector(getPostsError);

  if (status === 'loading') {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (status === 'failed') {
    return <div className={styles.error}>Error: {error}</div>;
  }

  return (
    <div className={styles.postsGrid}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default PostList;
