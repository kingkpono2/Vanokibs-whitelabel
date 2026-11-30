/**
 * The brand mark: a ship's helm whose rim is an open "C", for steering your technology and the brand's
 * initial. Four handles, a hub with an open centre (so it works on any background) and one cobalt blue.
 * White-label: replace HelmMark (and src/app/icon.svg) for another brand; the name comes from brand.ts.
 */
export const HELM = {
  spokes: 'M20 22.3V37.6M18 21.2L4.8 28.8M18 18.8L4.8 11.2M20 17.7V2.4',
  rim: 'M28.6 27.2A11.2 11.2 0 1 1 28.6 12.8',
};
export const BRAND_BLUE = '#1f4e8c';

export function HelmMark({ size = 32, color = BRAND_BLUE }: { size?: number; color?: string }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path d={HELM.spokes} fill="none" stroke={color} strokeWidth={2.9} strokeLinecap="round" />
      <path d={HELM.rim} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" />
      <circle cx="20" cy="20" r="2.73" fill="none" stroke={color} strokeWidth={2.34} />
    </svg>
  );
}

/** "CobaltHelm" -> ["Cobalt", "Helm"]: the second word is set in blue. Names without an inner capital stay one colour. */
function splitName(name: string): [string, string] {
  const n = name.trim();
  const i = n.search(/(?<=[a-z])[A-Z][a-z]*$/);
  return i > 0 ? [n.slice(0, i), n.slice(i)] : [n, ''];
}

export function Logo({ name, light = false, sub }: { name: string; light?: boolean; sub?: string }) {
  const [first, second] = splitName(name);
  return (
    <span className={`logo${light ? ' logo--light' : ''}`}>
      <HelmMark size={sub ? 40 : 34} color={light ? '#ffffff' : BRAND_BLUE} />
      <span className="logo-words">
        <span className="logo-text">{first}{second && <span className="logo-accent">{second}</span>}</span>
        {sub && <span className="logo-sub">{sub}</span>}
      </span>
    </span>
  );
}
