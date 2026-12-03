interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="w-full md:w-[768px] mx-auto px-6 md:px-8 py-16 pb-16">
      {children}
    </div>
  )
}
