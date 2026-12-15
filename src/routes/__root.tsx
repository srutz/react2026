import { Link, Outlet, createRootRoute, useLocation, useNavigate } from '@tanstack/react-router'
import { LucideAirplay } from 'lucide-react'
import { useEffect } from 'react'

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: () => <div>Alas, not found</div>
})

function RootComponent() {
  return (
    <div className="w-screen h-screen flex flex-col bg-orange-200">
      <Menubar />
      <div className="flex flex-col h-1 grow bg-white">
        <Outlet />
      </div>
      <Footer/>
    </div>
  )
}
function Footer() {
  const location = useLocation()
  return (
  <div className="bg-mauve-700 px-4 py-2 text-white">
    {location.href}
  </div>)
}

function Menubar() {
  return (
    <nav className="h-12 bg-mauve-700 text-white px-4 flex items-center gap-4">
      <LucideAirplay></LucideAirplay>
      <div className="uppercase leading-tight mr-8">Menubar</div>
      <Link to="/">
        Home
      </Link>
      <Link to="/quotes">
        Quotes
      </Link>
      <Link to="/about">
        About
      </Link>
    </nav>
  )
}