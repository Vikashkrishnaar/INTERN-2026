import { cn } from "cn"

function Card({ className, ...props }) {
  return (
    <div
      className={cn("rounded-xl border bg-card text-card-foreground shadow-sm", className)}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }) {
  return <div className={cn("space-y-1.5 p-6", className)} {...props} />
}

function CardTitle({ className, ...props }) {
  return <h2 className={cn("font-semibold leading-none tracking-tight", className)} {...props} />
}

function CardContent({ className, ...props }) {
  return <div className={cn("p-6 pt-0", className)} {...props} />
}

export { Card, CardContent, CardHeader, CardTitle }
