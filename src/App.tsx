import { Route, Routes } from "react-router-dom"
import { CircuitBackdrop } from "./components/CircuitBackdrop"
import { SiteFooter } from "./components/SiteFooter"
import { SiteHeader } from "./components/SiteHeader"
import { HomePage } from "./pages/HomePage"
import { SectionPage } from "./pages/SectionPage"

export default function App() {
  return (
    <div className="site">
      <CircuitBackdrop />
      <SiteHeader />
      <main className="shell site-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/projects"
            element={
              <SectionPage
                title="Projects"
                summary="Builds and write-ups will be listed here. None have been added yet."
              />
            }
          />
          <Route
            path="/research"
            element={
              <SectionPage
                title="Research"
                summary="Research notes will be collected here. None have been added yet."
              />
            }
          />
          <Route
            path="/journal"
            element={
              <SectionPage
                title="Journal"
                summary="Journal entries will appear here. None have been added yet."
              />
            }
          />
          <Route
            path="/gallery"
            element={
              <SectionPage
                title="Gallery"
                summary="Photos and figures will be collected here. None have been added yet."
              />
            }
          />
          <Route
            path="/about"
            element={
              <SectionPage
                title="About"
                summary="Aaryan Verma is an aspiring Electrical and Computer Engineering student. A longer introduction has not been added yet."
              />
            }
          />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}
