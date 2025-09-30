import { Navigate, Route, Routes } from "react-router-dom"
import Footer from "./components/footer"
import Header from "./components/header"
import ExtraMain from "./components/main"
import NormalMain from "./components/main/NormalMain"
import KapidaMain from "./components/main/KapidaMain"
import Kategoriler from "./components/main/Kategoriler"
import Kampaniyalar from "./components/main/Kampaniyalar"
import Hesabim from "./components/main/Hesabim"
import Sepetim from "./components/main/Sepetim"

function App() {

  return (
      <>
        <Header />
          <main className="bg-[#f3f6fa]">
            <Routes>
              <Route path="/" element={<Navigate to={'/extra'} replace />}/> 
              {/* /extra  AnaSehife*/}

              <Route path="/extra" element={<ExtraMain />}/>
              <Route path="/extra/kategoriler" element={<Kategoriler />}/>
              <Route path="/extra/sepetim" element={<Sepetim />}/>
              <Route path="/extra/kampaniyalar" element={<Kampaniyalar />}/>
              <Route path="/extra/hesabim" element={<Hesabim />}/>

              <Route path="/normal" element={<NormalMain />}/>
              <Route path="/kapida" element={<KapidaMain />}/>
            </Routes>
          </main>
        <Footer />
      </>
  )
}

export default App
