import { Route, Routes } from "react-router-dom"
import Home from "./pages/home/Home"
import Projects from "./pages/projects/Projects"
import BlogList from "./pages/blog/BlogList"
import BlogPost from "./pages/blog/BlogPost"
import Experience from "./pages/experience/Experience"
import Contact from "./pages/contact/Contact"

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/blog" element={<BlogList/>}/>
        <Route path="/blog/:slug" element={<BlogPost/>}/>
        <Route path="/experience" element={<Experience/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
    </div>  
  )
}

export default App
