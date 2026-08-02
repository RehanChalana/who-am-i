import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router-dom"
import { Analytics } from "@vercel/analytics/react"
import PageLoader from "./components/PageLoader"

const Home = lazy(() => import("./pages/home/Home"))
const Projects = lazy(() => import("./pages/projects/Projects"))
const BlogList = lazy(() => import("./pages/blog/BlogList"))
const BlogPost = lazy(() => import("./pages/blog/BlogPost"))
const Experience = lazy(() => import("./pages/experience/Experience"))
const Contact = lazy(() => import("./pages/contact/Contact"))

function App() {
  return (
    <>
      <Analytics />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/projects" element={<Projects/>}/>
          <Route path="/blog" element={<BlogList/>}/>
          <Route path="/blog/:slug" element={<BlogPost/>}/>
          <Route path="/experience" element={<Experience/>}/>
          <Route path="/contact" element={<Contact/>}/>
        </Routes>
      </Suspense>
    </>
  )
}

export default App
