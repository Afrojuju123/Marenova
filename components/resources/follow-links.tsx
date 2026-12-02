const profiles = [
  { name: 'Facebook', href: 'https://www.facebook.com/61596147076285' },
  { name: 'Instagram', href: 'https://www.instagram.com/marenovawellness' },
]

export function FollowLinks() {
  return (
    <nav aria-label="Follow Marenova" className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
      <span className="text-sm font-medium text-muted-foreground">Follow Marenova</span>
      {profiles.map(({ name, href }) => (
        <a key={name} href={href} rel="noreferrer" className="text-link inline-flex min-h-11 items-center" aria-label={`Follow Marenova on ${name}`}>
          {name}
        </a>
      ))}
    </nav>
  )
}
