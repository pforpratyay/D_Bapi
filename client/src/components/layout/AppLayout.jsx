import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-background text-on-surface antialiased">
      <Navbar />
      <main className="min-h-screen pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default AppLayout
