export function solve(value: unknown) {
  const { shift, cipher } = value as { shift: number; cipher: string };
  return cipher.replace(/[A-Z]/g, (letter) =>
    String.fromCharCode(((letter.charCodeAt(0) - 65 - shift + 26) % 26) + 65),
  );
}
