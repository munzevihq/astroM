import { getCollection } from 'astro:content';

export async function GET() {
  const posts = await getCollection('blog', ({ data }) => {
    return data.draft !== true;
  });

  const searchList = posts.map((post) => ({
    title: post.data.title,
    slug: post.slug || post.id,
    category: post.data.category,
    tags: post.data.tags,
  }));

  return new Response(JSON.stringify(searchList), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
