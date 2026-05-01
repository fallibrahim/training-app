"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Header = () => {
  const pathname = usePathname();

  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between">
      <h1>Mon site</h1>

      <nav>
        <ul className="flex space-x-4">
          <li>
            <Link
              href="/"
              className={pathname === "/" ? "text-yellow-400" : ""}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              href="/products"
              className={pathname === "/products" ? "text-yellow-400" : ""}
            >
              Products
            </Link>
          </li>

          <li>
            <Link
              href="/contact"
              className={pathname === "/contact" ? "text-yellow-400" : ""}
            >
              Contact
            </Link>
          </li>
          <li>
            <Link
              href="/dashboards"
              className={pathname === "/dashboards" ? "text-yellow-400" : ""}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              href="/users"
              className={pathname === "/users" ? "text-yellow-400" : ""}
            >
              Users
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;