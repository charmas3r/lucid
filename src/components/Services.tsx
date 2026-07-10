'use client';

import {
  Container,
  Title,
  Text,
  SimpleGrid,
  Box,
  Stack,
  Badge,
  Group,
} from '@mantine/core';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  IconDeviceDesktop,
  IconDeviceMobile,
  IconWorld,
  IconMail,
  IconSettings,
  IconMapPin,
  IconSearch,
  IconChartBar,
} from '@tabler/icons-react';

const services = [
  {
    icon: IconMapPin,
    title: 'Local SEO & Google Business Profile',
    subtitle: 'GET FOUND',
    description:
      'We put your business on the map — Google Business Profile optimization, local citations, reviews, and "near me" rankings across North County San Diego.',
    techs: ['GBP', 'CITATIONS', 'REVIEWS', 'MAPS'],
  },
  {
    icon: IconSearch,
    title: 'SEO & Content',
    subtitle: 'RANK & GROW',
    description:
      'Search-intent keyword strategy, on-page optimization, and content that ranks — turning organic search into a steady stream of qualified leads.',
    techs: ['KEYWORD RESEARCH', 'ON-PAGE', 'CONTENT', 'TECHNICAL SEO'],
  },
  {
    icon: IconChartBar,
    title: 'Link Building & PPC',
    subtitle: 'AUTHORITY & ADS',
    description:
      'Grow domain authority with citations and link building, and drive immediate leads with managed Google Ads while your SEO compounds.',
    techs: ['LINK BUILDING', 'GOOGLE ADS', 'DOMAIN AUTHORITY'],
  },
  {
    icon: IconWorld,
    title: 'Website Foundation',
    subtitle: 'BUILD & SUPPORT',
    description:
      'Fast, modern, SEO-ready websites that give your marketing a foundation to grow on — plus ongoing support to keep it converting.',
    techs: ['NEXTJS', 'SEO-READY', 'MOBILE-FIRST'],
  },
  {
    icon: IconDeviceMobile,
    title: 'Mobile Apps',
    subtitle: 'BUILD & SUPPORT',
    description:
      'When your business needs more than a website, we build modern mobile applications that enhance the customer experience.',
    techs: ['IOS', 'ANDROID', 'REACT NATIVE'],
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
};

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <Box
      component="section"
      id="services"
      py={100}
      style={{ background: '#081430' }}
      ref={ref}
    >
      <Container size="xl">
        <motion.div
          initial="initial"
          animate={isInView ? 'animate' : 'initial'}
          variants={{
            animate: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          <Stack align="center" gap="lg" mb={60}>
            <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
              <Badge
                size="lg"
                radius="xl"
                tt="uppercase"
                fw={600}
                style={{
                  background: 'rgba(77, 163, 255, 0.15)',
                  color: '#4DA3FF',
                  border: '1px solid rgba(77, 163, 255, 0.25)',
                  letterSpacing: '1px',
                  fontSize: '0.7rem',
                  padding: '10px 16px',
                }}
              >
                Services
              </Badge>
            </motion.div>
            <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
              <Title
                order={2}
                ta="center"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 700,
                  color: '#FFFFFF',
                }}
              >
                What we can do for your Escondido business
              </Title>
            </motion.div>
            <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
              <Text size="lg" ta="center" maw={600} style={{ color: '#A5B4CF' }}>
                From custom websites to SEO and ongoing support, we help businesses
                across Escondido — Grand Avenue, the Old Escondido Historic District,
                Felicita, and beyond — turn ideas into impactful results.
              </Text>
            </motion.div>
          </Stack>
        </motion.div>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="xl">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -8 }}
            >
            <Box
              p="xl"
              style={{
                background: '#0D1F4A',
                borderRadius: 16,
                border: '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
                height: '100%',
                transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
              }}
            >
              <Stack gap="md">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Box
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 12,
                      background: 'linear-gradient(135deg, rgba(77, 163, 255, 0.2) 0%, rgba(31, 79, 216, 0.15) 100%)',
                      border: '1px solid rgba(77, 163, 255, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <service.icon size={26} color="#4DA3FF" stroke={1.5} />
                  </Box>
                </motion.div>

                <Box>
                  <Title order={3} size="h4" mb={4} style={{ color: '#FFFFFF' }}>
                    {service.title}
                  </Title>
                  <Text
                    size="xs"
                    tt="uppercase"
                    fw={600}
                    style={{ color: '#7A94BA', letterSpacing: '0.5px' }}
                  >
                    {service.subtitle}
                  </Text>
                </Box>

                <Text size="sm" lh={1.7} style={{ color: '#A5B4CF' }}>
                  {service.description}
                </Text>

                <Group gap={4} mt="xs">
                  {service.techs.map((tech, i) => (
                    <Group key={tech} gap={4}>
                      <Text
                        size="xs"
                        fw={500}
                        style={{ color: '#7A94BA', letterSpacing: '0.3px' }}
                      >
                        {tech}
                      </Text>
                      {i < service.techs.length - 1 && (
                        <Box
                          style={{
                            width: 4,
                            height: 4,
                            borderRadius: '50%',
                            background: '#4DA3FF',
                          }}
                        />
                      )}
                    </Group>
                  ))}
                </Group>
              </Stack>
            </Box>
            </motion.div>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
