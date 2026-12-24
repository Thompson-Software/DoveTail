import type {ReactNode} from 'react';
import {cn} from '@dovetail/ui';
import {CtaBanner, Footer, Hero, Pricing, SiteNav} from '@dovetail/blocks';
import {Accordion, AccordionItem, Button} from '@dovetail/ui';

export interface PricingPageProps {
  brand?: ReactNode;
  brandHref?: string;
  className?: string;
}

/** Dedicated pricing page — compact hero, tier grid, FAQ accordion,
 *  closing CTA band, footer. */
export function PricingPage({brand = 'Acme', brandHref = '/', className}: PricingPageProps) {
  return (
    <div className={cn('bg-bg text-fg', className)}>
      <SiteNav
        brand={brand}
        brandHref={brandHref}
        links={[
          {label: 'Product', href: '#'},
          {label: 'Docs', href: '#'},
          {label: 'Blog', href: '#'},
        ]}
        actions={
          <>
            <Button variant="ghost" size="sm">Sign in</Button>
            <Button size="sm">Get started</Button>
          </>
        }
      />
      <main>
        <Hero
          eyebrow="Pricing"
          title="Simple, honest pricing"
          subtitle="Start free. Upgrade when you ship. Cancel anytime — your files are yours either way."
          actions={<Button size="lg">Start free</Button>}
        />
        <Pricing
          title="Choose your plan"
          tiers={[
            {
              name: 'Starter',
              price: '$0',
              period: '/mo',
              description: 'For side projects and learning.',
              features: ['All 20 components', 'Core tokens', 'Community support'],
              cta: {label: 'Start free', href: '#'},
            },
            {
              name: 'Pro',
              price: '$29',
              period: '/mo',
              description: 'For products in production.',
              features: [
                'Everything in Starter',
                'All blocks & templates',
                'Priority support',
                'Private Discord',
              ],
              cta: {label: 'Go Pro', href: '#'},
              highlighted: true,
            },
            {
              name: 'Team',
              price: '$99',
              period: '/mo',
              description: 'For companies.',
              features: [
                'Everything in Pro',
                'SSO & audit log',
                'Dedicated support',
                'Custom token themes',
              ],
              cta: {label: 'Contact us', href: '#'},
            },
          ]}
        />
        <section className="mx-auto max-w-3xl px-4 pb-16">
          <h2 className="mb-6 text-balance text-2xl font-bold tracking-tight text-fg">
            Frequently asked questions
          </h2>
          <Accordion>
            <AccordionItem title="Can I use Dovetail commercially?">
              <span className="text-md text-fg-muted">
                Yes — MIT licensed, no seat counts, no usage limits. Use it for client
                work, commercial products, anything.
              </span>
            </AccordionItem>
            <AccordionItem title="What happens if I cancel Pro?">
              <span className="text-md text-fg-muted">
                Your files stay yours — components, blocks, and templates are source
                you already own. Pro only gates new releases and support.
              </span>
            </AccordionItem>
            <AccordionItem title="Do you offer discounts for open source?">
              <span className="text-md text-fg-muted">
                Maintainers of public projects get Pro free — email us from your
                project address.
              </span>
            </AccordionItem>
          </Accordion>
        </section>
        <CtaBanner
          title="Still deciding? Start free."
          subtitle="The Starter plan includes every component — no credit card required."
          actions={<Button size="lg">Create free account</Button>}
        />
      </main>
      <Footer
        brand={brand}
        tagline="Beautiful interfaces, consistent systems."
        columns={[
          {
            title: 'Product',
            links: [
              {label: 'Components', href: '#'},
              {label: 'Blocks', href: '#'},
              {label: 'Templates', href: '#'},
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
        bottom={`© 2026 ${typeof brand === 'string' ? brand : 'Acme'} Inc.`}
      />
    </div>
  );
}
