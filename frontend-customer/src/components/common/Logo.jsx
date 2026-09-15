/**
 * Placeholder brand mark — original shape/text treatment, not a copy of
 * any existing artwork. Swap for the real logo once you have the file:
 *
 *   import logo from '../../assets/logo.png'
 *   <img src={logo} alt="Chick's Pops" className="h-12 w-12 rounded-full" />
 */
export default function Logo({ size = 44 }) {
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
