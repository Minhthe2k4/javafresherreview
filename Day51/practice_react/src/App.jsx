import './App.css'
import ComponentA from './ComponentA'
import ComponentB from './ComponentB'
import ConcurrentRequestEx1 from './ConcurrentRequesrEx1'
import ConcurrentRequestEx2 from './ConcurrentRequestEx2'
import ConcurrentRequestEx3 from './ConcurrentRequestEx3'
import UserFetch from './UserFetch'


function App() {

  return (
    <>               
      {/* <UserFetch /> */}

      {/* <ComponentA />
      <ComponentB /> */}

      {/* <ConcurrentRequestEx1 /> */}

      {/* <ConcurrentRequestEx2 /> */}

      <ConcurrentRequestEx3 urls={['https://jsonplacseholder.typicode.com/posts/1', 'https://jsonplaceholderx.typicode.com/users/2']} />
    </>
  )
}

export default App
