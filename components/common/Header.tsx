import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import Link from "next/link";
import Image from "next/image";

export function Header() {
  return (
    <header className="border-b py-6 border-gray-200">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center">

          {/* Logo only */}
          <div className="flex items-center">
            <div className="w-14 h-14 rounded-full border-2 border-gray-400 overflow-hidden">
              <Image
                src="/bea.png" // logo from public folder
                alt="Bea Store Logo"
                width={200}
                height={200}
                className="object-cover"
              />
            </div>
          </div>

          {/* Navigation - evenly spaced */}
          <nav className="flex-1">
            <ul className="flex justify-center items-center gap-8">
              <li>
                <Link href="/" className="inline-block">Home</Link>
              </li>
              <li>
                <Link href="/about" className="inline-block">About</Link>
              </li>
              <li>
                <Link href="/projects" className="inline-block">Projects</Link>
              </li>
              <li>
                <Link href="/blog" className="inline-block">Blogs</Link>
              </li>
            </ul>
          </nav>

          {/* Contact & Theme Toggle */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button>Contact Us</Button>
          </div>

        </div>
      </div>
    </header>
  )
}
