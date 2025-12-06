import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts, selectAllPosts } from '../../store/posts/postsSlice';
import PostList from '../../components/PostList/PostList';
import styles from './HomePage.module.css';

const HomePage = () => {
  const dispatch = useDispatch();
  const posts = useSelector(selectAllPosts);

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts());
    }
  }, [dispatch, posts.length]);

  return (
    <div className={styles.homePage}>
      <PostList />
    </div>
  );
};

export default HomePage;
