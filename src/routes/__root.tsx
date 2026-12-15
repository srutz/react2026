import { Link, Outlet, createRootRoute } from '@tanstack/react-router'
import { LucideAirplay } from 'lucide-react'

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
    </div>
  )
}

function Menubar() {
  return (
    <div className="h-12 bg-mauve-700 text-white px-4 flex items-center gap-4">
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
    </div>
  )
}