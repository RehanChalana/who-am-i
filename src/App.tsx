import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router-dom"
import { Analytics } from "@vercel/analytics/react"
import PageLoader from "./components/PageLoader"
import MusicPlayer from "./components/MusicPlayer"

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

      {/*
        Persistent music player.
        - Mobile: sits just above the MobileNav (bottom-16), full width.
        - Desktop (lg+): sits at the very bottom, offset to the right of the sidebar.
          The sidebar wrapper is "p-2 pr-0" + "w-64" = 8px + 256px = 264px left offset.
      */}
      <div
        className="fixed bottom-16 left-0 right-0 z-40 p-2 bg-black border-t border-green-900/50
                   lg:bottom-0 lg:left-[264px]"
      >
        <MusicPlayer />
      </div>
    </>
  )
}

export default App
