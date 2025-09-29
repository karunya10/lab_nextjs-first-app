import Link from "next/link";
import React from "react";

function Navbar() {
  return (
    <nav className="pt-10 flex justify-evenly items-center">
      <Link href="/about">About</Link>
      <Link href="/">Home</Link>
      <Link href="/users">Users</Link>
    </nav>
  );
}

export default Navbar;
