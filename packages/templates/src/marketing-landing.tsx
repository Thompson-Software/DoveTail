import type {ReactNode} from 'react';
import {cn} from '@dovetail/ui';
import {
  CtaBanner,
  Features,
  Footer,
  Hero,
  LogoCloud,
  Pricing,
  SiteNav,
  Testimonials,
} from '@dovetail/blocks';
import {Button} from '@dovetail/ui';

export interface MarketingLandingProps {
  /** Brand name shown in nav + footer. */
  brand?: ReactNode;
  /** Where the brand mark links. */
  brandHref?: string;
  className?: string;
}

/** Full marketing landing page — nav, hero, logo cloud, features,
 *  testimonials, pricing, CTA band, footer. Demo content; swap the copy
 *  and data for your product. */
export function MarketingLanding({
  brand = 'Acme',
  brandHref = '/',
  className,
}: MarketingLandingProps) {
  return (
    <div className={cn('bg-bg text-fg', className)}>
      <SiteNav
        brand={brand}
        brandHref={brandHref}
        links={[
          {label: 'Product', href: '#features'},
          {label: 'Pricing', href: '#pricing'},
          {label: 'Customers', href: '#customers'},
        ]}
        actions={<Button size="sm">Get started</Button>}
      />
      <main>
        <Hero
          eyebrow="Now in public beta"
          title="Ship beautiful products faster"
          subtitle="Pre-assembled sections and components that stay consistent from landing page to dashboard."
          actions={
            <>
              <Button href="#pricing">Start building</Button>
              <Button href="#features" variant="secondary">
                See the features
              </Button>
            </>
          }
        />
        <LogoCloud
          title="Powering product teams at"
          logos={[
            {label: 'Vercelia'},
            {label: 'Northwind'},
            {label: 'Acme Corp'},
            {label: 'Globex'},
            {label: 'Initech'},
            {label: 'Umbrella'},
          ]}
        />
        <Features
          id="features"
          title="Everything you need"
          subtitle="Composed from the same tokens and components — consistent at any size."
          items={[
            {
              title: 'Tokens first',
              description: 'One --dt-* contract drives color, space, type and motion.',
              tone: 'accent',
            },
            {
              title: 'Owned files',
              description: 'Copy any block into your repo and edit it freely.',
              tone: 'info',
            },
            {
              title: 'Agent-ready',
              description: 'Skills teach your agent the same workflow you use.',
              tone: 'success',
            },
          ]}
        />
        <Testimonials
          id="customers"
          title="Teams ship faster with it"
          items={[
            {
              quote: 'We replaced three internal libraries with these blocks. Reviews that used to take days now take minutes.',
              name: 'Charlie Bradbury',
              role: 'Design Lead, Northwind',
            },
            {
              quote: 'The token layer means our marketing site and app finally look like the same product.',
              name: 'Kevin Tran',
              role: 'Founder, Acme Corp',
            },
            {
              quote: 'Our agent builds entire pages from the skills. The check step catches what review used to.',
              name: 'Jody Mills',
              role: 'Staff Engineer, Globex',
            },
          ]}
        />
        <Pricing
          id="pricing"
          title="Simple pricing"
          subtitle="Free forever. Pro when you need more."
          tiers={[
            {
              name: 'Starter',
              price: '$0',
              period: '/mo',
              description: 'For side projects.',
              features: ['All components', 'Core tokens', 'Community support'],
              cta: {label: 'Start free', href: '#'},
            },
            {
              name: 'Pro',
              price: '$29',
              period: '/mo',
              description: 'For products in production.',
              features: ['Everything in Starter', 'All blocks & templates', 'Priority support'],
              cta: {label: 'Go Pro', href: '#'},
              highlighted: true,
            },
            {
              name: 'Team',
              price: '$99',
              period: '/mo',
              description: 'For companies.',
              features: ['Everything in Pro', 'SSO & audit log', 'Dedicated support'],
              cta: {label: 'Contact us', href: '#'},
            },
          ]}
        />
        <CtaBanner
          title="Ready to build interfaces that fit together?"
          subtitle="Copy the components, install the skills, and ship consistent UI from day one."
          actions={
            <>
              <Button size="lg">Start building</Button>
              <Button size="lg" variant="secondary">
                Read the docs
              </Button>
            </>
          }
        />
      </main>
      <Footer
        brand={brand}
        tagline="Beautiful interfaces, consistent systems."
        columns={[
          {
            title: 'Product',
            links: [
              {label: 'Features', href: '#features'},
              {label: 'Pricing', href: '#pricing'},
              {label: 'Changelog', href: '#'},
            ],
          },
          {
            title: 'Company',
            links: [
              {label: 'About', href: '#'},
              {label: 'Blog', href: '#'},
              {label: 'Careers', href: '#'},
            ],
          },
        ]}
        bottom={`© 2026 ${typeof brand === 'string' ? brand : 'Acme'} Inc. — Built with Dovetail.`}
      />
    </div>
  );
}
