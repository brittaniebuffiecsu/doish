import { cn } from '@/lib/utils' // Add to lib/utils.ts: export const cn = (...classes) => classes.filter(Boolean).join(' ')

export default function GlassCard({ className, children, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className={cn(
      'glass-card backdrop-blur-xl hover:shadow-indigo-500/10 hover:scale-[1.02] rounded-3xl p-6 md:p-8 transition-all duration-300',
      className
    )} {...props}>
      {children}
    </div>
  )
}
