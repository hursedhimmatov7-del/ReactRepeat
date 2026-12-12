import React from "react";
import { Link, Outlet } from "react-router";
const Layout = () => {
  return (
    <>
      <nav className="flex gap-6 border-b border-zinc-200 px-8 py-4 text-sm font-medium md:px-12">
        <Link className="hover:underline" to="/">Home</Link>
        <Link className="hover:underline" to="/about">About</Link>
      </nav>
      <Outlet />
    </>
  )
}

export default Layout
