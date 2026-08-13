import { motion, type HTMLMotionProps } from 'framer-motion'
import { forwardRef } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: ButtonVariant
  children: React.ReactNode
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-charcoal text-ivory hover:bg-charcoal/90 border border-charcoal',
  secondary:
    'bg-champagne/20 text-charcoal hover:bg-champagne/30 border border-champagne/40',
  ghost:
    'bg-transparent text-charcoal hover:bg-charcoal/5 border border-transparent',
  outline:
    'bg-transparent text-charcoal border border-charcoal/20 hover:border-charcoal/40 hover:bg-charcoal/5',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', children, className = '', ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        whileHover={{ y: -1 }}
        transition={{ duration: 0.2 }}
        className={`
          inline-flex items-center justify-center gap-2
          min-h-[48px] px-8 py-3
          font-sans text-xs font-medium uppercase tracking-widest
          transition-colors duration-300
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory
          disabled:opacity-50 disabled:pointer-events-none
          ${variants[variant]}
          ${className}
        `}
        {...props}
      >
        {children}
      </motion.button>
    )
  },
)

Button.displayName = 'Button'
