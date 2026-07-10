import { getAllPosts, SanityPost } from '@/lib/sanity';
import { BlogContent } from './BlogContent';

export const revalidate = 60;

export default async function BlogPage() {
  let posts: SanityPost[] = [];

  try {
    posts = await getAllPosts();
  } catch (error) {
    console.error('Error fetching posts from Sanity:', error);
  }

  return <BlogContent posts={posts} />;
}
