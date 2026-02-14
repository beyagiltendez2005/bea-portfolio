export default function HomePage() {
  return (
    <div
      className="h-screen w-full bg-cover bg-center"
      style={{ backgroundImage: "url('/yang.jpg')" }} // image from public folder
    >
      <div className="flex items-center justify-center h-full">
        <h1 className="text-white text-4xl font-bold">Main Pagess</h1>
      </div>
    </div>
  )
}
