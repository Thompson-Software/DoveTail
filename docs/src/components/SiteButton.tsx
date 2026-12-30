import useBaseUrl from '@docusaurus/useBaseUrl';
import {Button, type ButtonProps} from '@dovetail/ui';

/** Button for site navigation — resolves `href` against the docs baseUrl so
 *  internal links work when the site is served below a subpath (GitHub Pages
 *  project sites live under /dovetail/). External URLs, hash and mailto links
 *  pass through untouched. */
export default function SiteButton({href, ...rest}: ButtonProps) {
  const resolved = useBaseUrl(typeof href === 'string' ? href : '');
  return <Button href={typeof href === 'string' ? resolved : href} {...rest} />;
}
