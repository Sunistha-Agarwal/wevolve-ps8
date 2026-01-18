// components/ui/toast-types.ts
export type ToastProps = {
  variant?: "default" | "destructive"
  open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  children?: React.ReactNode
}

export type ToastActionElement = React.ReactElement<{
  altText: string
  onClick?: () => void
}>