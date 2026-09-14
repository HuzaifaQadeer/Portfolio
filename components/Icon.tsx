/*
  Icon set — 14 marks, one component, zero dependencies.

  LICENCES
  --------
  UI glyphs (arrow-right, arrow-up-right, download, file-text, mail, map-pin,
  graduation-cap, git-branch, layers, lock, chevron-right) are Lucide, ISC
  Licence, Copyright (c) 2022 Lucide Contributors. Lucide is itself a fork of
  Feather, MIT Licence, Copyright (c) 2013-2023 Cole Bemis — the ISC grant
  carries that MIT notice forward, so both are named here.

  Brand marks (github, linkedin, youtube) are the CARVE-OUT: Lucide removed
  every brand mark in 0.3xx and does not ship them, so these three are the
  official monochrome silhouettes on the same 24x24 grid rather than Lucide
  geometry. They are filled, not stroked. Trademarks belong to their owners and
  are used here nominatively, as links to the site owner's own profiles.

  HOW THE GEOMETRY IS KEPT HONEST
  -------------------------------
  The `paths` map holds ONLY bare <path>/<circle>/<line> children. Every shared
  attribute — viewBox, fill, stroke, stroke-width, linecap, linejoin — lives on
  the wrapper <svg> below and nowhere else. A pasted icon therefore cannot smuggle
  in its own stroke-width, which is the loudest tell of a hand-assembled set.
  If you add an icon: strip it down to its inner elements before pasting.

  Brand marks need the inverse of the stroke defaults, so the wrapper applies a
  PER-ICON OVERRIDE (fill: currentColor, stroke: none) rather than exposing a
  separate `brand` variant — the caller writes <Icon name="github" /> exactly
  like any other name and cannot get the pairing wrong. Brand marks are
  monochrome via currentColor; no brand hex appears in this file.

  Server component by design. There is no state, no effect and no handler here.
*/

const paths = {
  'arrow-right': (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),
  'arrow-up-right': (
    <>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </>
  ),
  download: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m7 10 5 5 5-5" />
      <path d="M12 15V3" />
    </>
  ),
  'file-text': (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </>
  ),
  mail: (
    // Lucide draws the envelope body as <rect>; redrawn as an equivalent rounded
    // path so the map stays path/circle/line only.
    <>
      <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
  github: (
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.194 22 16.442 22 12.017 22 6.484 17.523 2 12 2Z" />
  ),
  linkedin: (
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
  ),
  youtube: (
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
  ),
  'map-pin': (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  'graduation-cap': (
    <>
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M22 10v6" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </>
  ),
  'git-branch': (
    <>
      <line x1="6" x2="6" y1="3" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </>
  ),
  layers: (
    <>
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </>
  ),
  lock: (
    // Body redrawn from Lucide's <rect x="3" y="11" width="18" height="11" rx="2">.
    <>
      <path d="M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  ),
  'chevron-right': <path d="m9 18 6-6-6-6" />,
}

/**
 * Every icon this site can draw. Passing a name that is not in `paths` is a
 * compile error, so there is no runtime fallback and no missing-glyph state.
 */
export type IconName = keyof typeof paths

type IconProps = {
  name: IconName
  /** Size and colour. Defaults to `size-4` (16px); colour comes from currentColor. */
  className?: string
  /**
   * Omit for decorative icons — the default is aria-hidden, which is correct
   * whenever adjacent text already says what the icon means. Supply a label ONLY
   * when the icon is the sole content of a control or link; it switches the svg
   * to role="img" and exposes the label to assistive tech.
   */
  label?: string
}

export default function Icon({ name, className = 'size-4', label }: IconProps) {
  // Brand marks are filled silhouettes; everything else is a 2px stroke.
  // Narrowed by comparison rather than a lookup table so renaming a brand key
  // fails the typecheck instead of silently falling through to the stroke path.
  const isBrand = name === 'github' || name === 'linkedin' || name === 'youtube'

  return (
    <svg
      viewBox="0 0 24 24"
      fill={isBrand ? 'currentColor' : 'none'}
      stroke={isBrand ? 'none' : 'currentColor'}
      strokeWidth={isBrand ? undefined : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      // shrink-0 first so a caller's own size utility still wins; without it an
      // icon in a flex row squashes against long text.
      className={`shrink-0 ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {paths[name]}
    </svg>
  )
}
