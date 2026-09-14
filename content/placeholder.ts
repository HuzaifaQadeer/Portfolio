/**
 * The one definition of "this value has not been supplied yet".
 *
 * The honesty policy is the thing on this site that must not have two definitions:
 * if one component treats a string as unfilled and another treats the same string
 * as real, the same value can render as a dashed slot in one place and as a claim
 * in another. So the predicate lives here and nowhere else.
 *
 * The test is the bare prefix, not "TODO: " — content files contain plain `'TODO'`
 * values, and those must count as unfilled too.
 */
export function isPlaceholder(value: string): boolean {
  return value.startsWith('TODO')
}

/** Prefix for composing placeholder copy that is written out for the reader. */
export const TODO_LABEL = 'TODO: '
