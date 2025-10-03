export default function TestPage() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">BOMANI Test Page</h1>
        <p className="text-xl mb-8">If you can see this, the server is working!</p>
        <div className="bg-blue-600 text-white px-6 py-3 rounded-lg">
          Server Status: ✅ Running
        </div>
      </div>
    </div>
  )
}
