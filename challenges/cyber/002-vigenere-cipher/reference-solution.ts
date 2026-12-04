export function solve(value: unknown) {
  const { key, cipher } = value as { key: string; cipher: string };
  let k = 0;
  return cipher.replace(/[A-Z]/g, (letter) => {
    const shift = key.charCodeAt(k++ % key.length) - 65;
    return String.fromCharCode(
      ((letter.charCodeAt(0) - 65 - shift + 26) % 26) + 65,
    );
  });
}
