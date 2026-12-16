import type { APIRoute } from 'astro';
import { getEntry, getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const profileEntry = await getEntry('profile', 'main');
  
  if (!profileEntry) {
    return new Response('Profile not found', { status: 404 });
  }
  
  const profile = profileEntry.data;
  const posts = await getCollection('blog');
  
  // Sort posts by date descending
  posts.sort((a, b) => new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf());

  const experiences = await getCollection('experience');
  experiences.sort((a, b) => a.data.order - b.data.order);

  const base = site ? site.toString() : 'https://judeadeniji.github.io/';

  const workList = experiences.map(exp => {
    const url = new URL(`work/${exp.id}/`, base).href;
    return `- [${exp.data.company} — ${exp.data.role}](${url}): ${exp.data.description}`;
  }).join('\n');
  
  // Strip markdown and HTML from the first sentence of the bio
  const cleanBio = profile.bio.split('\n')[0].replace(/<[^>]*>?/gm, '').replace(/\*\*/g, '');
  
  const blogList = posts.map(post => {
    const url = new URL(`llms/blog/${post.id}.md`, base).href;
    return `- [${post.data.title}](${url}): ${post.data.description}`;
  }).join('\n');

  const content = `# ${profile.name}

> ${cleanBio}

## Table of Contents

### Main Sections

- [Home](${base}): Product Engineer building interactive web applications.
- [Work](${new URL('work/', base).href}): Case studies of shipped products.
- [About](${new URL('about/', base).href}): Background, capabilities, and open source.
- [Blog](${new URL('blog', base).href}): Articles on web development, AI orchestration, and software architecture.
- [Resume](${new URL('resume/', base).href}): Printable resume — experience, projects, and competencies.

### Case Studies

${workList}

### Blog Posts

${blogList}

### Key Facts

- [Contact Email](mailto:${profile.contact.email}): Can be contacted via email.
- [GitHub](${profile.contact.github}): GitHub profile.
- [LinkedIn](${profile.contact.linkedin}): LinkedIn profile.
- [Twitter (X)](https://x.com/${profile.twitterHandle}): Twitter/X profile.${profile.contact.location ? `\n- Location: ${profile.name} is a Product Engineer based in ${profile.contact.location}.` : ''}
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
