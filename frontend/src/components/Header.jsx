// src/components/Header.jsx
export default function Header() {
  return (
    <header className="bg-[#ffe6b0] flex h-24 items-center justify-end px-6">
      <span className="text-xl font-semibold text-[#AE6B55]">
        Time and Place
    </span>
    <nav className="text-xl font-semibold text-[#AE6B55] ml-auto px-4 space-x-4">
      <a href="/explore">Explore</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </nav>
    </header>
  )
}
// cornflower #6495ED
// cream shell #F5EEDB
// benjamin moore audubon russet #AE6B5