/**
 * Markering voor content die JUNO nog moet invullen of laten bevestigen. Een
 * waarde die TBD is rendert nergens: geen placeholder, geen streepje. Zo kan
 * een half ingevulde case in de repo staan zonder dat er iets verzonnens live
 * gaat.
 */
export const TBD = "TBD";

export type Tbd = typeof TBD;

/** Een veld dat nog TBD mag zijn. */
export type Fillable<T = string> = T | Tbd;

export function isFilled<T>(value: T | Tbd): value is T {
  return value !== TBD;
}
