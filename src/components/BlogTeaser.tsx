import { Box, Container, Title, Text, SimpleGrid, Card, Stack, Group, Button } from '@mantine/core';
import Image from 'next/image';
import Link from 'next/link';
import { IconArrowRight } from '@tabler/icons-react';
import { getAllPosts, urlFor, SanityPost } from '@/lib/sanity';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
}

export async function BlogTeaser() {
  let posts: SanityPost[] = [];
  try {
    posts = (await getAllPosts()).slice(0, 3);
  } catch (error) {
    console.error('Error fetching posts for teaser:', error);
  }

  if (posts.length === 0) return null;

  return (
    <Box component="section" py={100} style={{ background: '#0A1A3F' }}>
      <Container size="xl">
        <Group justify="space-between" align="flex-end" mb={40}>
          <Stack gap="xs">
            <Text tt="uppercase" fw={600} size="sm" style={{ color: '#4DA3FF' }}>
              From the blog
            </Text>
            <Title order={2} style={{ color: '#FFFFFF' }}>
              SEO & marketing insights
            </Title>
          </Stack>
          <Button component={Link} href="/blog" variant="subtle"
            rightSection={<IconArrowRight size={16} />} style={{ color: '#4DA3FF' }}>
            View all
          </Button>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
          {posts.map((post) => {
            const img = post.mainImage?.asset?._ref
              ? urlFor(post.mainImage).width(800).height(450).quality(85).url()
              : null;
            return (
              <Card key={post._id} component={Link} href={`/blog/${post.slug.current}`}
                radius="lg" padding="lg"
                style={{ background: '#081430', border: '1px solid rgba(77,163,255,0.12)' }}>
                {img && (
                  <Card.Section>
                    <Image src={img} alt={post.mainImage?.alt || post.title}
                      width={800} height={450}
                      style={{ width: '100%', height: 'auto', display: 'block' }} />
                  </Card.Section>
                )}
                <Stack gap="xs" mt="md">
                  <Title order={3} style={{ color: '#FFFFFF', fontSize: '1.15rem' }}>
                    {post.title}
                  </Title>
                  {post.excerpt && (
                    <Text size="sm" lineClamp={2} style={{ color: '#A5B4CF' }}>
                      {post.excerpt}
                    </Text>
                  )}
                  <Text size="xs" style={{ color: '#6B7A99' }}>{formatDate(post.publishedAt)}</Text>
                </Stack>
              </Card>
            );
          })}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
