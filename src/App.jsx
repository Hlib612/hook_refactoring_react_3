import Header from "./components/Header.jsx";
import PostsPage from "./components/PostsPage.jsx";
import './App.css'

function App() {
  
  return (
    <>
     <div className="app">
             <Header />
             <main className="container">
               <PostsPage />
             </main>
           </div>
    </>
  )
}

export default App
