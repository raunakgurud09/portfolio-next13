interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="w-full md:w-[768px] mx-auto px-4 md:px-0 py-16 pb-32">
      {children}
    </div>
  )
}
