export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen w-full bg-[#f8fbff] text-slate-800 antialiased overflow-x-hidden selection:bg-blue-600 selection:text-white">
      {children}
    </div>
  )
}

