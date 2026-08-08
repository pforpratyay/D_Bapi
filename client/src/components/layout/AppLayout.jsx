import { Outlet } from 'react-router-dom'
import CustomizerFAB from '../showcase/CustomizerFAB'
import Footer from './Footer'
import Navbar from './Navbar'
import ScrollToTop from './ScrollToTop'

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-background text-on-surface antialiased">
      <ScrollToTop />
      <Navbar />
      <main className="min-h-screen pt-16 sm:pt-20">
        <Outlet />
      </main>
      <Footer />
      <CustomizerFAB />
    </div>
  )
}

export default AppLayout
