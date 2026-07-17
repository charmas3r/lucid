'use client';

import { PortableText, type PortableTextComponents } from '@portabletext/react';
import { Title, Text, List, Anchor, Blockquote, Box } from '@mantine/core';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <Text mb="md" style={{ color: '#A5B4CF', lineHeight: 1.8, fontSize: '1.05rem' }}>
        {children}
      </Text>
    ),
    h2: ({ children }) => (
      <Title order={2} mt={44} mb="md" style={{ color: '#FFFFFF' }}>
        {children}
      </Title>
    ),
    h3: ({ children }) => (
      <Title order={3} mt={32} mb="sm" style={{ color: '#FFFFFF' }}>
        {children}
      </Title>
    ),
    blockquote: ({ children }) => (
      <Blockquote color="#4DA3FF" mb="lg" style={{ color: '#A5B4CF' }}>
        {children}
      </Blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <List mb="md" spacing="xs" style={{ color: '#A5B4CF' }}>
        {children}
      </List>
    ),
    number: ({ children }) => (
      <List type="ordered" mb="md" spacing="xs" style={{ color: '#A5B4CF' }}>
        {children}
      </List>
    ),
  },
  listItem: {
    bullet: ({ children }) => <List.Item>{children}</List.Item>,
    number: ({ children }) => <List.Item>{children}</List.Item>,
  },
  marks: {
    strong: ({ children }) => (
      <Text component="span" fw={700} style={{ color: '#FFFFFF' }}>
        {children}
      </Text>
    ),
    em: ({ children }) => (
      <Text component="span" fs="italic">
        {children}
      </Text>
    ),
    link: ({ children, value }) => {
      const href: string = value?.href || '#';
      const external = /^https?:\/\//.test(href);
      return (
        <Anchor
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer nofollow' : undefined}
          style={{ color: '#4DA3FF' }}
        >
          {children}
        </Anchor>
      );
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref) return null;
      const url = urlFor(value).width(1200).quality(85).url();
      return (
        <Box my={32} style={{ borderRadius: 12, overflow: 'hidden' }}>
          <Image
            src={url}
            alt={value.alt || ''}
            width={1200}
            height={675}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </Box>
      );
    },
  },
};

export function PortableTextRenderer({ value }: { value: unknown[] }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <PortableText value={value as any} components={components} />;
}
