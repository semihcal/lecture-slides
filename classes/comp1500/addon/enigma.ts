// Exact Enigma I logic for the week12-3 activities: rotors I, II, III (left to
// right), reflector B, ring settings A, one plugboard cable (H-L).
// Check: start AAA without cables, AAAAA gives BDZGO.
const W = ['EKMFLGDQVZNTOWYHXUSPAIBRCJ', 'AJDKSIRUXBLHWTMCQGZNPYFVOE', 'BDFHJLCPRTXVZNYEIWGAKMUSQO']
const NOTCH = [16, 4, 21]
const REF = 'YRUHQSLDPXNGOKMIEBFZCWVJAT'
export const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
export const START = [3, 0, 16]
const plug = (x: number) => (x === 7 ? 11 : x === 11 ? 7 : x)

/** One step of the rotors, before the current flows. */
export function step([l, m, r]: number[]) {
  if (m === NOTCH[1]) { l++; m++ }
  else if (r === NOTCH[2]) m++
  return [l % 26, m % 26, (r + 1) % 26]
}

/** The letter after each stage: key, plugboard, 3 rotors, reflector, 3 rotors, plugboard. */
export function path(c: string, s: number[]) {
  let x = AZ.indexOf(c)
  const o = [x]
  x = plug(x); o.push(x)
  for (const i of [2, 1, 0]) { x = (AZ.indexOf(W[i][(x + s[i]) % 26]) - s[i] + 26) % 26; o.push(x) }
  x = AZ.indexOf(REF[x]); o.push(x)
  for (const i of [0, 1, 2]) { x = (W[i].indexOf(AZ[(x + s[i]) % 26]) - s[i] + 26) % 26; o.push(x) }
  o.push(plug(x))
  return o.map(i => AZ[i])
}

/** Encrypt a text from a start state. */
export function run(t: string, s: number[]) {
  let out = ''
  for (const c of t) { s = step(s); out += path(c, s)[9] }
  return { out, s }
}
