import './App.css'
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts } from './store/actions/post-action';
import { useEffect } from 'react';

function App() {

  // Use the useSelector hook to access the state from the Redux store. The state.posts refers to the posts slice of the state, which is managed by the postReducer. The post, loading, and error properties are destructured from this slice of state for easier access in the component.
  const {post, loading, error} = useSelector((state) => state.posts);

  // Use the useDispatch hook to get the dispatch function from the Redux store. This function is used to dispatch actions to the store, which will then be handled by the reducers to update the state.
  const dispatch = useDispatch()  //syntax: dispatch(action)

  useEffect(() => {
    dispatch(fetchPosts());

  }, [dispatch]);

  if (loading) {
    return <h1>Loading...</h1>
  }

  if (error) {
    return <h1>Error: {error}</h1>
  }

  return (
    <>
    <h1>List of posts</h1>
      {
        
        post.map((post) => (
          <ul key={post.id}>
            <li>Title: {post.title}</li>
            <li>Body: {post.body}</li>
          </ul>
          
        ))
        
      }
    </>
  )
}

export default App
