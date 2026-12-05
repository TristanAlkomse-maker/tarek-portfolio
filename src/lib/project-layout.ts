import type { Project } from '@/types';

export type Placement = { project: Project; span: 4 | 6 | 8 | 12; size: 'lg' | 'md' | 'sm' };

/** Wide desktop screenshots look best in wide cells; phones and typographic covers fit narrow ones. */
const prefersWide = (p: Project) => !p.compact && p.coverType === 'screenshot' && p.coverImage?.device === 'desktop';

/**
 * Builds an asymmetric grid: rows of two cells. A wide + narrow pair becomes 8/4 (side alternates
 * each such row), equal pairs become 6/6. A trailing single item takes 8 columns.
 */
export function placeProjects(list: Project[]): Placement[] {
  const out: Placement[] = [];
  let flip = false;
  for (let i = 0; i < list.length; i += 2) {
    const a = list[i];
    const b = list[i + 1];
    if (!b) {
      out.push(a.compact ? { project: a, span: 4, size: 'sm' } : { project: a, span: 8, size: 'lg' });
      break;
    }
    const wa = prefersWide(a);
    const wb = prefersWide(b);
    if (wa !== wb) {
      const wide = wa ? a : b;
      const narrow = wa ? b : a;
      const row: Placement[] = [
        { project: wide, span: 8, size: 'lg' },
        { project: narrow, span: 4, size: 'sm' },
      ];
      out.push(...(flip ? row.reverse() : row));
      flip = !flip;
    } else if (a.compact || b.compact) {
      // A compact item never grows to half width: pair it 4/8 with its neighbour.
      const small = a.compact ? a : b;
      const other = a.compact ? b : a;
      out.push({ project: other, span: 8, size: 'lg' }, { project: small, span: 4, size: 'sm' });
    } else {
      out.push({ project: a, span: 6, size: 'md' }, { project: b, span: 6, size: 'md' });
    }
  }
  return out;
}
