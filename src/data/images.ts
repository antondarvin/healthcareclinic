// Photography lives in src/assets/images. Any of the extensions below is picked
// up at build time, so images can be dropped in without touching this file.
const modules = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp,avif,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

function find(name: string): string | undefined {
  const entry = Object.entries(modules).find(([path]) => path.includes(`/${name}.`))
  return entry?.[1]
}

/**
 * Optional photography. Each value is undefined until a matching file exists, in
 * which case the illustrated fallback in the same slot is used instead.
 */
export const images = {
  hero: find('hero'),
  about: find('about'),
  doctor1: find('doctor-1'),
  doctor2: find('doctor-2'),
  doctor3: find('doctor-3'),
}
