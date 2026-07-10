'use client';

import { useMemo, useState } from 'react';
import {
  Box, Container, Title, Text, SimpleGrid, Card, Badge, Group, Stack, Button,
} from '@mantine/core';
import Image from 'next/image';
import Link from 'next/link';
import { Navigation, Footer } from '@/components';
import { urlFor, SanityPost, SanityCategory } from '@/lib/sanity';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
}

export function BlogContent({ posts }: { posts: SanityPost[] }) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = useMemo(() => {
    const map = new Map<string, SanityCategory>();
    posts.forEach((p) => (p.categories || []).forEach((c) => map.set(c.slug.current, c)));
    return Array.from(map.values());
  }, [posts]);

  const visible = activeCategory
    ? posts.filter((p) => (p.categories || []).some((c) => c.slug.current === activeCategory))
    : posts;

  return (
    <>
      <Navigation />
      <main>
        <Box component="section" pt={{ base: 140, md: 180 }} pb={60} style={{ background: '#0A1A3F' }}>
          <Container size="xl">
            <Stack gap="md" align="center" ta="center">
              <Badge size="lg" radius="xl" tt="uppercase" fw={600}
                style={{ background: 'rgba(77, 163, 255, 0.15)', color: '#4DA3FF' }}>
                The Lucid Blog
              </Badge>
              <Title order={1} style={{ color: '#FFFFFF', fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
                SEO & marketing that gets you found
              </Title>
              <Text maw={620} style={{ color: '#A5B4CF' }}>
                Practical SEO, local marketing, and web strategy for North County San Diego businesses.
              </Text>
            </Stack>
          </Container>
        </Box>

        <Box component="section" pb={100} style={{ background: '#081430' }}>
          <Container size="xl">
            {categories.length > 0 && (
              <Group gap="xs" justify="center" mb={40} pt={40}>
                <Button size="xs" radius="xl"
                  variant={activeCategory === null ? 'filled' : 'default'}
                  onClick={() => setActiveCategory(null)}>
                  All
                </Button>
                {categories.map((c) => (
                  <Button key={c.slug.current} size="xs" radius="xl"
                    variant={activeCategory === c.slug.current ? 'filled' : 'default'}
                    onClick={() => setActiveCategory(c.slug.current)}>
                    {c.title}
                  </Button>
                ))}
              </Group>
            )}

            {visible.length === 0 ? (
              <Text ta="center" pt={60} style={{ color: '#A5B4CF' }}>
                New articles are on the way — check back soon.
              </Text>
            ) : (
              <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
                {visible.map((post) => {
                  const img = post.mainImage?.asset?._ref
                    ? urlFor(post.mainImage).width(800).height(450).quality(85).url()
                    : null;
                  return (
                    <Card key={post._id} component={Link} href={`/blog/${post.slug.current}`}
                      radius="lg" padding="lg"
                      style={{ background: '#0A1A3F', border: '1px solid rgba(77,163,255,0.12)' }}>
                      {img && (
                        <Card.Section>
                          <Image src={img} alt={post.mainImage?.alt || post.title}
                            width={800} height={450}
                            style={{ width: '100%', height: 'auto', display: 'block' }} />
                        </Card.Section>
                      )}
                      <Stack gap="xs" mt="md">
                        {post.categories?.[0] && (
                          <Text size="xs" tt="uppercase" fw={600} style={{ color: '#4DA3FF' }}>
                            {post.categories[0].title}
                          </Text>
                        )}
                        <Title order={3} style={{ color: '#FFFFFF', fontSize: '1.25rem' }}>
                          {post.title}
                        </Title>
                        {post.excerpt && (
                          <Text size="sm" lineClamp={3} style={{ color: '#A5B4CF' }}>
                            {post.excerpt}
                          </Text>
                        )}
                        <Text size="xs" style={{ color: '#6B7A99' }}>
                          {formatDate(post.publishedAt)}
                          {post.author?.name ? ` · ${post.author.name}` : ''}
                        </Text>
                      </Stack>
                    </Card>
                  );
                })}
              </SimpleGrid>
            )}
          </Container>
        </Box>
      </main>
      <Footer />
    </>
  );
}
