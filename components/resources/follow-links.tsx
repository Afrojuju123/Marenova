const profiles = [
  { name: 'Facebook', href: 'https://www.facebook.com/61596147076285' },
  { name: 'Instagram', href: 'https://www.instagram.com/marenovawellness' },
]

export function FollowLinks() {
  return (
    <nav aria-label="Follow Marenova" className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
      <span className="text-sm font-medium text-muted-foreground">Follow Marenova</span>
      {profiles.map(({ name, href }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-background transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" aria-label={`Follow Marenova on ${name} (opens in a new tab)`} title={`Follow Marenova on ${name} (opens in a new tab)`}>
          <img src={`/images/${name.toLowerCase()}.svg`} alt="" width="22" height="22" />
        </a>
      ))}
    </nav>
  )
}
