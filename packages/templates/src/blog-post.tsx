import {Avatar, Badge, Breadcrumb, Card, Separator} from '@dovetail/ui';

export interface BlogPostPageProps {
  className?: string;
}

/** Blog/article page — breadcrumb, headline, meta row, prose column,
 *  author card, tag row. Pair with your CMS or MDX pipeline for content. */
export function BlogPostPage({className}: BlogPostPageProps) {
  return (
    <article className={className}>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <Breadcrumb
          className="mb-8"
          items={[
            {label: 'Blog', href: '#'},
            {label: 'Engineering'},
          ]}
        />

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <Badge tone="accent">Engineering</Badge>
            <Badge tone="neutral">Design systems</Badge>
          </div>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-fg sm:text-5xl">
            Why we ship tokens before components
          </h1>
          <div className="flex items-center gap-3 text-sm text-fg-muted">
            <Avatar name="Charlie Bradbury" size="sm" />
            <span className="font-medium text-fg">Charlie Bradbury</span>
            <span aria-hidden="true">·</span>
            <time dateTime="2026-12-20">Dec 20, 2026</time>
            <span aria-hidden="true">·</span>
            <span>6 min read</span>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-5 text-md leading-relaxed text-fg">
          <p className="text-pretty">
            Every design system eventually faces the same question: where do the
            decisions live? In a component library, the answer is usually
            scattered — a button hardcodes its radius, a card invents its own
            shadow, and six months later the product has eleven kinds of
            "secondary button." Banish one and two more crawl out of the
            woodwork.
          </p>
          <p className="text-pretty">
            Dovetail starts one level lower. A single <code>tokens.css</code> file
            declares every visual decision — color, spacing, type, radius,
            elevation, motion — as CSS custom properties. Components don't own
            these values; they reference them. When the brand changes, you edit
            one file and the entire system re-themes.
          </p>
          <h2 className="pt-2 text-2xl font-bold tracking-tight text-fg">
            Tokens are the API
          </h2>
          <p className="text-pretty">
            Treating tokens as the contract — not an implementation detail — is
            what makes the rest of the system composable. Blocks built from
            components inherit the theme automatically. A marketing page, an
            app dashboard, and an auth screen all resolve the same{' '}
            <code>--dt-accent</code>, the same spacing scale, the same motion
            curve.
          </p>
          <p className="text-pretty">
            The payoff shows up in review: a diff that changes{' '}
            <code>--dt-radius-md</code> is obviously a design decision, not a
            hex. And because everything is a CSS variable, theming is a
            cascade — dark mode, scoped themes, and accent overrides all work
            without touching component code.
          </p>
          <h2 className="pt-2 text-2xl font-bold tracking-tight text-fg">
            What this means for agents
          </h2>
          <p className="text-pretty">
            Agents are unusually good at working inside a constrained system and
            unusually bad at inventing consistent design from scratch. Left
            unwarded, they will improvise six new grays and a radius no one has
            ever seen. A written token spec plus owned component files gives
            them exactly what they need: the rules, the vocabulary, and a way to
            check their work.
          </p>
        </div>

        <Separator className="my-8" />

        <Card className="flex items-center gap-4 p-5">
          <Avatar name="Charlie Bradbury" size="lg" />
          <div className="flex flex-col gap-1">
            <span className="text-md font-semibold text-fg">Written by Charlie Bradbury</span>
            <span className="text-sm text-fg-muted">
              Design systems lead. Hacker, hunter, queen of the geek realm.
              Built component libraries at two startups, one very large
              company, and one apocalypse.
            </span>
          </div>
        </Card>
      </div>
    </article>
  );
}
