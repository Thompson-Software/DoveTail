import {clsx, type ClassValue} from 'clsx';
import {twMerge} from 'tailwind-merge';

/** Merge class names; tailwind-merge resolves utility conflicts so the
 *  consumer's `className` genuinely wins over component defaults. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
