import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const DIR = path.join(process.cwd(), 'content/tutoriales');

// Lee todos los .mdx de content/tutoriales y devuelve su frontmatter + slug.
// El contenido completo (body) solo se carga en la página de detalle,
// para no cargar todo el markdown en la página de búsqueda.
export function getAllTutoriales() {
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.mdx'));

  return files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, '');
    const raw = fs.readFileSync(path.join(DIR, filename), 'utf8');
    const { data } = matter(raw);

    return {
      slug,
      titulo: data.titulo || slug,
      resumen: data.resumen || '',
      software: data.software || 'catia', // 'catia' | 'nx'
      modulo: data.modulo || '',
      nivel: data.nivel || 'principiante',
      youtubeId: data.youtubeId || null,
      etiquetas: data.etiquetas || []
    };
  });
}

export function getTutorialBySlug(slug) {
  const filePath = path.join(DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);
  return { slug, ...data, content };
}

export function getAllSlugs() {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''));
}
