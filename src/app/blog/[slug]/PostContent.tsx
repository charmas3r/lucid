'use client';

import { Box, Container, Title, Text, Group, Stack, Badge, Button, Divider } from '@mantine/core';
import Image from 'next/image';
import Link from 'next/link';
import { Navigation, Footer } from '@/components';
import { PortableTextRenderer } from '@/components/PortableTextRenderer';
import { urlFor, SanityPost } from '@/lib/sanity';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

export function PostContent({ post }: { post: SanityPost }) {
  const heroImg = post.mainImage?.asset?._ref
    ? urlFor(post.mainImage).width(1600).height(800).quality(90).url()
    : null;

  return (
    <>
      <Navigation />
      <main>
        <Box component="section" pt={{ base: 140, md: 180 }} pb={40} style={{ background: '#0A1A3F' }}>
          <Container size="md">
            <Stack gap="md">
              <Group gap="xs">
                {(post.categories || []).map((c) => (
                  <Badge key={c.slug.current} radius="xl"
                    style={{ background: 'rgba(77,163,255,0.15)', color: '#4DA3FF' }}>
                    {c.title}
                  </Badge>
                ))}
              </Group>
              <Title order={1} style={{ color: '#FFFFFF', fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.2 }}>
                {post.title}
              </Title>
              <Text size="sm" style={{ color: '#6B7A99' }}>
                {formatDate(post.publishedAt)}
                {post.author?.name ? ` · ${post.author.name}` : ''}
                {post.author?.role ? `, ${post.author.role}` : ''}
              </Text>
            </Stack>
          </Container>
        </Box>

        {heroImg && (
          <Container size="md" pb={20}>
            <Box style={{ borderRadius: 16, overflow: 'hidden' }}>
              <Image src={heroImg} alt={post.mainImage?.alt || post.title}
                width={1600} height={800}
                style={{ width: '100%', height: 'auto', display: 'block' }} priority />
            </Box>
          </Container>
        )}

        <Box component="section" pb={80} style={{ background: '#081430' }}>
          <Container size="md" pt={40}>
            {post.body && post.body.length > 0 ? (
              <PortableTextRenderer value={post.body} />
            ) : (
              <Text style={{ color: '#A5B4CF' }}>{post.excerpt}</Text>
            )}

            <Divider my={48} color="rgba(77,163,255,0.15)" />

            <Stack align="center" gap="md">
              <Title order={3} ta="center" style={{ color: '#FFFFFF' }}>
                Want results like this for your business?
              </Title>
              <Button component={Link} href="/contact" size="lg" radius="xl"
                style={{ background: 'linear-gradient(135deg, #1F4FD8 0%, #4DA3FF 100%)' }}>
                Get a free quote
              </Button>
            </Stack>
          </Container>
        </Box>
      </main>
      <Footer />
    </>
  );
}
