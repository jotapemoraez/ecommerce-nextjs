import { BarChart3, Package, Plus, Settings } from "lucide-react";
import Link from "next/link";

export default function Sidebar({currentPath = "/dashboard"}: {currentPath: string}) {

  const navigation = [ 
    {name: "Dashboard", href: "/dashboard", icon: BarChart3 },
    {name: "Inventory", href: "/inventory", icon: Package },
    {name: "Add Product", href: "/add-product", icon: Plus },
    {name: "Settings", href: "/settings", icon: Settings }
  ]

  return (
    <div className="fixed left-0 top-0 bg-gray-900 text-white w-64 min-h-screen p-6 z-10">
      <div className="mb-8">
        <div className="flex items-center space-x-2 mb-4">
          <BarChart3 className="w-10 h-10"/>
          <span className="text-lg font-semibold">Inventory App</span>
        </div>

        <nav className="space-y-1">
          <div className="text-sm font-semibold text-gray-400 uppercase">
            Inventory
          </div>
          {navigation.map( (nav,key) => {
              const IconComponent = nav.icon
              const isActive = currentPath === nav.href
              return (
              <Link className={`flex items-center space-x-3 py-2 px-3 rounded-lg
                 ${isActive ? 
                  "bg-purple-100 text-gray-800" 
                  : "hover:bg-gray-800 text-gray-300"}`} 
                href={nav.href} key={key}>
                <IconComponent className="w-5 h-5"/>
                <span className="text-sm">{nav.name}</span>
              </Link>
          )})}
        </nav>
        <div className="absolute bottom-0 left-0">

        </div>
      </div>
    </div>
  )

}