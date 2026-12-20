import { contact } from "@/lib/site"
import { cn } from "cn"

/** Email address that can wrap after the @, rather than in the middle of the name. */
export function EmailLink({ className }: { className?: string }) {
  const at = contact.email.indexOf("@")
  const local = contact.email.slice(0, at)
  const host = contact.email.slice(at)
  return (
    <a href={`mailto:${contact.email}`} className={cn("underline decoration-primary underline-offset-4", className)}>
      {local}
      <wbr />
      {host}
    </a>
  )
}