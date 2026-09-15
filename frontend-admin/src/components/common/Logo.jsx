/**
 * Placeholder brand mark. This is an original text/shape treatment, not a
 * copy of any existing artwork — it exists so the app looks finished out
 * of the box. Swap it for your real logo file:
 *
 *   import logo from '../../assets/logo.png'
 *   <img src={logo} alt="Chick's Pops" className="h-12 w-12 rounded-full" />
 *
 * Drop the real file at src/assets/logo.png (or .svg) first.
 */
export default function Logo({ size = 48 }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-brand-yellow font-black text-brand-red-deep shadow-inner"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
      aria-hidden="true"
    >
      CP
    </span>
  )
}
