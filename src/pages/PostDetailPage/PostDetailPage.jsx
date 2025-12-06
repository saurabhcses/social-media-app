import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectAllPosts, fetchPosts, getPostsStatus } from '../../store/posts/postsSlice';
import styles from './PostDetailPage.module.css';

const PostDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const posts = useSelector(selectAllPosts);
  const postStatus = useSelector(getPostsStatus);

  const post = posts.find(p => p.id === Number(id));

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts());
    }
  }, [posts.length, dispatch]);

  if (postStatus === 'loading') {
    return <div className={styles.loading}>Loading post details...</div>;
  }

  if (!post) {
    return <div className={styles.error}>Post not found</div>;
  }

  return (
    <div className={styles.detailPage}>
      <h2>Details Page For Post With ID {id}</h2>
      <div className={styles.postDetail}>
        <img 
          src={post.imgSrc} 
          alt={post.title} 
          className={styles.detailImage}
          onError={(e) => {
            e.target.src = `https://picsum.photos/600/400?random=${post.id}`;
          }}
        />
        <div className={styles.detailContent}>
          <p><strong>User ID:</strong> {post.userId}</p>
          <h3><strong>Title:</strong> {post.title}</h3>
          <p><strong>Body:</strong> {post.body}</p>
        </div>
      </div>
    </div>
  );
};

export default PostDetailPage;
