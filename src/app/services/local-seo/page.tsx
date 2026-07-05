'use client';

import {
  Container,
  Title,
  Text,
  Button,
  Box,
  Badge,
  Stack,
  SimpleGrid,
  ThemeIcon,
  Group,
  Table,
  Accordion,
} from '@mantine/core';
import { motion, useInView } from 'framer-motion';
import { Fragment, useRef } from 'react';
import Link from 'next/link';
import {
  IconCheck,
  IconMapPin,
  IconBrandGoogle,
  IconStar,
  IconPhoneCall,
  IconRoute,
  IconListCheck,
  IconReportAnalytics,
  IconWorldWww,
  IconLink,
} from '@tabler/icons-react';
import { Navigation, Footer, RequestReportButton } from '@/components';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// Deliverables — grouped by category, the centerpiece of the page.
const deliverableGroups = [
  {
    category: 'Google Business Profile',
    icon: IconBrandGoogle,
    items: [
      {
        name: 'Profile setup & verification',
        detail: 'We claim, verify, and lock down your Google Business Profile with accurate NAP (name, address, phone) details.',
        cadence: 'One-time',
      },
      {
        name: 'Categories & services',
        detail: 'Primary and secondary categories plus itemized services chosen to match what Escondido customers actually search for.',
        cadence: 'Ongoing',
      },
      {
        name: 'Google Posts',
        detail: 'Offers, updates, and events published straight to your profile so it stays active in the eyes of Google.',
        cadence: '4 / month',
      },
      {
        name: 'Photo & video uploads',
        detail: 'Fresh, geo-tagged images of your work, team, and storefront — the signals that make a listing feel alive.',
        cadence: '8 / month',
      },
      {
        name: 'Q&A and review responses',
        detail: 'We seed common questions, answer them, and reply to every review so your profile reads as engaged and trustworthy.',
        cadence: 'Ongoing',
      },
    ],
  },
  {
    category: 'Reporting & Analytics',
    icon: IconReportAnalytics,
    items: [
      {
        name: 'Local keyword research',
        detail: '"Near me" and Escondido / North County search terms mapped to the pages and profile fields that should rank for them.',
        cadence: 'Quarterly',
      },
      {
        name: 'Competitor research',
        detail: 'We audit the businesses winning your map pack and pinpoint the gaps you can realistically take from them.',
        cadence: 'Quarterly',
      },
      {
        name: 'Rank & map-pack tracking',
        detail: 'Grid tracking that shows where you rank across the city — not just at your front door, but block by block.',
        cadence: 'Monthly',
      },
      {
        name: 'Monthly summary report',
        detail: 'A plain-English rundown of calls, direction requests, and ranking movement, plus exactly what we are doing next.',
        cadence: 'Monthly',
      },
    ],
  },
  {
    category: 'On-Page & Technical Local SEO',
    icon: IconWorldWww,
    items: [
      {
        name: 'LocalBusiness schema markup',
        detail: 'Structured data that spells out your NAP, hours, and service area so Google and AI assistants read them correctly.',
        cadence: 'One-time',
      },
      {
        name: 'NAP consistency',
        detail: 'Your name, address, and phone number made identical everywhere they appear — the foundation of local trust.',
        cadence: 'Ongoing',
      },
      {
        name: 'Location & service-area pages',
        detail: 'Genuinely useful pages for Escondido and neighboring cities like San Marcos, Vista, and Rancho Bernardo.',
        cadence: 'Included',
      },
      {
        name: 'Titles, meta & page speed',
        detail: 'Locally-targeted title and description writing paired with Core Web Vitals fixes so pages load fast and click well.',
        cadence: 'Ongoing',
      },
    ],
  },
  {
    category: 'Off-Page — Citations & Reviews',
    icon: IconLink,
    items: [
      {
        name: 'Citations & business listings',
        detail: 'Submissions to the top general and industry-specific directories, each carrying a consistent NAP back to you.',
        cadence: '30+ listings',
      },
      {
        name: 'Review generation strategy',
        detail: 'A simple, repeatable flow that turns your happy North County customers into a steady stream of 5-star reviews.',
        cadence: 'Ongoing',
      },
      {
        name: 'Local link building',
        detail: 'Outreach to North County publications, sponsors, and partners to earn the local links that move map rankings.',
        cadence: 'Monthly',
      },
      {
        name: 'Social profile optimization',
        detail: 'Consistent, linked social profiles that reinforce your NAP and give Google more reasons to trust your business.',
        cadence: 'One-time',
      },
    ],
  },
];

const whyLocal = [
  {
    icon: IconMapPin,
    stat: '46%',
    title: 'Searches are local',
    description: 'Nearly half of all Google searches are looking for something nearby. If you are not in the local results, you are invisible to them.',
  },
  {
    icon: IconStar,
    stat: 'Top 3',
    title: 'The map pack wins',
    description: 'Most people choose from the three businesses in Google\'s Map Pack. Everything below the fold rarely gets a click.',
  },
  {
    icon: IconPhoneCall,
    stat: '76%',
    title: 'Visit within a day',
    description: 'Three out of four people who search for a local business on their phone visit one within 24 hours. Local intent is buying intent.',
  },
  {
    icon: IconRoute,
    stat: '#1 factor',
    title: 'Proximity + relevance',
    description: 'Google ranks the map pack on distance, relevance, and prominence. We work all three so Escondido customers find you first.',
  },
];

const process = [
  {
    step: '01',
    title: 'Local Audit',
    description: 'We benchmark your Google Business Profile, citations, reviews, and rankings against the businesses beating you in Escondido and North County.',
  },
  {
    step: '02',
    title: 'Optimize the Foundation',
    description: 'Profile, categories, NAP, and LocalBusiness schema get cleaned up first. These fixes move rankings faster than anything else.',
  },
  {
    step: '03',
    title: 'Build Authority',
    description: 'We add citations, earn local links, and put a review engine in place so Google sees a business the community clearly trusts.',
  },
  {
    step: '04',
    title: 'Track & Report',
    description: 'Every month you get grid rankings, call and direction stats, and a clear read on what we did and what comes next.',
  },
];

const faqs = [
  {
    question: 'What is local SEO, exactly?',
    answer: 'Local SEO is the work that gets your business found by people searching nearby — the Google Map Pack, "near me" results, and Google Maps itself. Instead of competing with the whole internet, you compete for the customers who are actually in Escondido and North County San Diego looking for what you offer. It combines your Google Business Profile, consistent business listings, reviews, and locally-focused website content.',
  },
  {
    question: 'Do I really need a Google Business Profile?',
    answer: 'Yes — it is the single most important asset in local SEO. Your Google Business Profile is what powers the map results, the panel on the right side of search, and your presence in Google Maps. Without a claimed, optimized profile you simply cannot appear in the Map Pack, no matter how good your website is. If you do not have one yet, setting it up is the first thing we do.',
  },
  {
    question: 'Can you actually improve my Map Pack ranking?',
    answer: 'We can move the levers Google uses — relevance, prominence, and how your proximity is understood — but no honest agency can promise a specific position. What we do promise is disciplined work on the factors that matter: profile optimization, NAP consistency, citations, reviews, local links, and location content. For most local businesses in a market like Escondido, that combination produces meaningful map and call growth within a few months.',
  },
  {
    question: 'What if I serve multiple cities or a whole service area?',
    answer: 'That is common in North County, and we plan for it. If customers come to you, we anchor everything to your verified address. If you travel to customers, we configure a service area on your profile and build dedicated pages for the cities you cover — Escondido, San Marcos, Vista, Rancho Bernardo, and beyond — so each one has a real reason to rank.',
  },
  {
    question: 'How is this different from regular SEO?',
    answer: 'Regular SEO is about ranking web pages in the standard blue-link results, often nationally. Local SEO is about ranking your business in map and "near me" results for a specific geography. They overlap — both care about a fast, well-structured site — but local SEO adds the Google Business Profile, citations, reviews, and proximity signals that traditional SEO does not touch. Many Lucid clients run both together.',
  },
  {
    question: 'How long until I see results?',
    answer: 'Profile and citation fixes can shift things within a few weeks. The bigger gains — steady map-pack visibility, review volume, and local links — build over three to six months. Local SEO is a compounding investment: the work you do this quarter keeps paying off in the next.',
  },
];

export default function LocalSeoPage() {
  const heroRef = useRef(null);
  const whyRef = useRef(null);
  const deliverablesRef = useRef(null);
  const processRef = useRef(null);
  const faqRef = useRef(null);
  const ctaRef = useRef(null);

  const heroInView = useInView(heroRef, { once: true });
  const whyInView = useInView(whyRef, { once: true, margin: '-100px' });
  const deliverablesInView = useInView(deliverablesRef, { once: true, margin: '-100px' });
  const processInView = useInView(processRef, { once: true, margin: '-100px' });
  const faqInView = useInView(faqRef, { once: true, margin: '-100px' });
  const ctaInView = useInView(ctaRef, { once: true, margin: '-100px' });

  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <Box
          component="section"
          pt={160}
          pb={100}
          style={{
            background: 'linear-gradient(180deg, #0D1F4A 0%, #0A1A3F 100%)',
            position: 'relative',
            overflow: 'hidden',
          }}
          ref={heroRef}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            style={{
              position: 'absolute',
              top: '10%',
              right: '5%',
              width: 450,
              height: 450,
              background: 'radial-gradient(circle, rgba(12, 206, 107, 0.15) 0%, transparent 70%)',
              borderRadius: '50%',
              pointerEvents: 'none',
            }}
          />

          <Container size="xl" style={{ position: 'relative' }}>
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate={heroInView ? 'animate' : 'initial'}
            >
              <Stack align="center" gap="xl">
                <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
                  <Badge
                    size="lg"
                    radius="xl"
                    tt="uppercase"
                    fw={600}
                    leftSection={<IconMapPin size={14} />}
                    style={{
                      background: 'rgba(12, 206, 107, 0.1)',
                      color: '#0CCE6B',
                      border: '1px solid rgba(12, 206, 107, 0.2)',
                      letterSpacing: '1px',
                      fontSize: '0.7rem',
                      padding: '10px 16px',
                    }}
                  >
                    Local SEO — Escondido & North County
                  </Badge>
                </motion.div>

                <motion.div variants={fadeInUp} transition={{ duration: 0.6 }}>
                  <Title
                    order={1}
                    ta="center"
                    maw={900}
                    style={{
                      fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                      fontWeight: 700,
                      lineHeight: 1.1,
                      color: '#FFFFFF',
                    }}
                  >
                    Get Your Business Into the{' '}
                    <Text
                      component="span"
                      inherit
                      style={{
                        background: 'linear-gradient(135deg, #0CCE6B 0%, #4DA3FF 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      Google Map Pack
                    </Text>
                  </Title>
                </motion.div>

                <motion.div variants={fadeInUp} transition={{ duration: 0.6 }}>
                  <Text
                    size="xl"
                    ta="center"
                    maw={750}
                    lh={1.8}
                    style={{ color: 'rgba(255, 255, 255, 0.7)' }}
                  >
                    When someone in Escondido searches for what you do, most of them pick from the
                    top three results on the map. We do the local SEO work that puts your business
                    in that top three — and keeps it there.
                  </Text>
                </motion.div>

                {/* Trust indicators */}
                <motion.div variants={fadeInUp} transition={{ duration: 0.6 }}>
                  <Group gap="xl" mt="md">
                    <Group gap="sm">
                      <ThemeIcon
                        size={50}
                        radius="xl"
                        style={{
                          background: 'rgba(255, 255, 255, 0.08)',
                          border: '1px solid rgba(12, 206, 107, 0.25)',
                        }}
                      >
                        <IconBrandGoogle size={26} color="#0CCE6B" stroke={1.5} />
                      </ThemeIcon>
                      <Box>
                        <Text size="sm" fw={600} style={{ color: '#FFFFFF' }}>
                          Map Pack Ranking
                        </Text>
                        <Text size="xs" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                          Show up in the top 3
                        </Text>
                      </Box>
                    </Group>
                    <Group gap="sm">
                      <ThemeIcon
                        size={50}
                        radius="xl"
                        style={{
                          background: 'rgba(255, 255, 255, 0.08)',
                          border: '1px solid rgba(12, 206, 107, 0.25)',
                        }}
                      >
                        <IconStar size={26} color="#0CCE6B" stroke={1.5} />
                      </ThemeIcon>
                      <Box>
                        <Text size="sm" fw={600} style={{ color: '#FFFFFF' }}>
                          More Reviews
                        </Text>
                        <Text size="xs" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                          Build local trust
                        </Text>
                      </Box>
                    </Group>
                  </Group>
                </motion.div>

                <motion.div variants={fadeInUp} transition={{ duration: 0.6 }}>
                  <Group gap="md" mt="md">
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <RequestReportButton reportType="seo" size="lg">
                        Get Free Local SEO Report
                      </RequestReportButton>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Button
                        component={Link}
                        href="#whats-included"
                        size="lg"
                        radius="xl"
                        variant="outline"
                        styles={{
                          root: {
                            borderColor: 'rgba(255, 255, 255, 0.25)',
                            color: '#FFFFFF',
                          },
                        }}
                      >
                        See What&apos;s Included
                      </Button>
                    </motion.div>
                  </Group>
                </motion.div>
              </Stack>
            </motion.div>
          </Container>
        </Box>

        {/* Why Local SEO Section */}
        <Box
          component="section"
          py={100}
          style={{ background: '#0D1F4A' }}
          ref={whyRef}
        >
          <Container size="xl">
            <motion.div
              initial="initial"
              animate={whyInView ? 'animate' : 'initial'}
              variants={staggerContainer}
            >
              <Stack align="center" gap="lg" mb={60}>
                <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
                  <Badge
                    size="lg"
                    radius="xl"
                    tt="uppercase"
                    fw={600}
                    style={{
                      background: 'rgba(12, 206, 107, 0.15)',
                      color: '#0CCE6B',
                      border: '1px solid rgba(12, 206, 107, 0.3)',
                      letterSpacing: '1px',
                      fontSize: '0.7rem',
                      padding: '10px 16px',
                    }}
                  >
                    Why It Matters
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
                    Local Customers Are Searching Right Now
                  </Title>
                </motion.div>
                <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
                  <Text size="lg" ta="center" maw={720} lh={1.8} style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                    Local search is where nearby customers with real buying intent decide who to call.
                    Here is why winning it changes everything for a business in North County San Diego.
                  </Text>
                </motion.div>
              </Stack>
            </motion.div>

            <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="xl">
              {whyLocal.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={whyInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <Box
                    p="xl"
                    style={{
                      background: 'rgba(255, 255, 255, 0.04)',
                      borderRadius: 20,
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      height: '100%',
                    }}
                  >
                    <Stack gap="md">
                      <ThemeIcon
                        size={56}
                        radius="xl"
                        style={{
                          background: 'linear-gradient(135deg, #0CCE6B 0%, #1F4FD8 100%)',
                        }}
                      >
                        <item.icon size={28} color="#FFFFFF" stroke={1.5} />
                      </ThemeIcon>
                      <Text
                        fw={700}
                        style={{
                          fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
                          color: '#0CCE6B',
                          lineHeight: 1.1,
                        }}
                      >
                        {item.stat}
                      </Text>
                      <Title order={3} size="h4" style={{ color: '#FFFFFF' }}>
                        {item.title}
                      </Title>
                      <Text size="sm" lh={1.7} style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                        {item.description}
                      </Text>
                    </Stack>
                  </Box>
                </motion.div>
              ))}
            </SimpleGrid>
          </Container>
        </Box>

        {/* Deliverables Table — the centerpiece */}
        <Box
          component="section"
          id="whats-included"
          py={100}
          style={{ background: '#0A1A3F' }}
          ref={deliverablesRef}
        >
          <Container size="xl">
            <motion.div
              initial="initial"
              animate={deliverablesInView ? 'animate' : 'initial'}
              variants={staggerContainer}
            >
              <Stack align="center" gap="lg" mb={60}>
                <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
                  <Badge
                    size="lg"
                    radius="xl"
                    tt="uppercase"
                    fw={600}
                    leftSection={<IconListCheck size={14} />}
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: '#FFFFFF',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      letterSpacing: '1px',
                      fontSize: '0.7rem',
                      padding: '10px 16px',
                    }}
                  >
                    What&apos;s Included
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
                    Exactly What Goes Into Your Local SEO
                  </Title>
                </motion.div>
                <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
                  <Text size="lg" ta="center" maw={720} lh={1.8} style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                    No vague retainers or mystery deliverables. Here is the full checklist of work we do
                    every month to grow your visibility across Escondido and North County — line by line.
                  </Text>
                </motion.div>
              </Stack>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={deliverablesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Box
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  borderRadius: 24,
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  overflow: 'hidden',
                }}
              >
                <Table.ScrollContainer minWidth={720}>
                  <Table
                    verticalSpacing="md"
                    horizontalSpacing="lg"
                    style={{ color: '#FFFFFF' }}
                  >
                    <Table.Thead>
                      <Table.Tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.12)' }}>
                        <Table.Th style={{ color: 'rgba(255, 255, 255, 0.55)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', fontSize: '0.7rem', width: '28%' }}>
                          Deliverable
                        </Table.Th>
                        <Table.Th style={{ color: 'rgba(255, 255, 255, 0.55)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', fontSize: '0.7rem' }}>
                          What it covers
                        </Table.Th>
                        <Table.Th style={{ color: 'rgba(255, 255, 255, 0.55)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', fontSize: '0.7rem', width: '14%', textAlign: 'center' }}>
                          Cadence
                        </Table.Th>
                        <Table.Th style={{ color: 'rgba(255, 255, 255, 0.55)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', fontSize: '0.7rem', width: '8%', textAlign: 'center' }}>
                          Included
                        </Table.Th>
                      </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                      {deliverableGroups.map((group) => (
                        <Fragment key={group.category}>
                          <Table.Tr
                            style={{ background: 'rgba(12, 206, 107, 0.06)' }}
                          >
                            <Table.Td colSpan={4} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                              <Group gap="sm">
                                <ThemeIcon
                                  size={32}
                                  radius="md"
                                  style={{ background: 'linear-gradient(135deg, #0CCE6B 0%, #1F4FD8 100%)' }}
                                >
                                  <group.icon size={18} color="#FFFFFF" stroke={1.5} />
                                </ThemeIcon>
                                <Text fw={700} tt="uppercase" style={{ color: '#0CCE6B', letterSpacing: '0.5px', fontSize: '0.8rem' }}>
                                  {group.category}
                                </Text>
                              </Group>
                            </Table.Td>
                          </Table.Tr>
                          {group.items.map((item) => (
                            <Table.Tr
                              key={item.name}
                              style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}
                            >
                              <Table.Td>
                                <Text fw={600} size="sm" style={{ color: '#FFFFFF' }}>
                                  {item.name}
                                </Text>
                              </Table.Td>
                              <Table.Td>
                                <Text size="sm" lh={1.6} style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                                  {item.detail}
                                </Text>
                              </Table.Td>
                              <Table.Td style={{ textAlign: 'center' }}>
                                <Badge
                                  size="sm"
                                  radius="sm"
                                  style={{
                                    background: 'rgba(77, 163, 255, 0.12)',
                                    color: '#4DA3FF',
                                    border: '1px solid rgba(77, 163, 255, 0.2)',
                                    fontWeight: 600,
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {item.cadence}
                                </Badge>
                              </Table.Td>
                              <Table.Td style={{ textAlign: 'center' }}>
                                <Box
                                  style={{
                                    width: 24,
                                    height: 24,
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #0CCE6B 0%, #4DA3FF 100%)',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  <IconCheck size={14} color="#FFFFFF" stroke={3} />
                                </Box>
                              </Table.Td>
                            </Table.Tr>
                          ))}
                        </Fragment>
                      ))}
                    </Table.Tbody>
                  </Table>
                </Table.ScrollContainer>
              </Box>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={deliverablesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Group justify="center" mt={50}>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <RequestReportButton reportType="seo" size="lg">
                    See Where You Stand Today
                  </RequestReportButton>
                </motion.div>
              </Group>
            </motion.div>
          </Container>
        </Box>

        {/* Process Section */}
        <Box
          component="section"
          py={100}
          style={{
            background: 'linear-gradient(180deg, #0D1F4A 0%, #0A1A3F 100%)',
          }}
          ref={processRef}
        >
          <Container size="xl">
            <motion.div
              initial="initial"
              animate={processInView ? 'animate' : 'initial'}
              variants={staggerContainer}
            >
              <Stack align="center" gap="lg" mb={60}>
                <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
                  <Badge
                    size="lg"
                    radius="xl"
                    tt="uppercase"
                    fw={600}
                    style={{
                      background: 'rgba(77, 163, 255, 0.12)',
                      color: '#4DA3FF',
                      border: '1px solid rgba(77, 163, 255, 0.25)',
                      letterSpacing: '1px',
                      fontSize: '0.7rem',
                      padding: '10px 16px',
                    }}
                  >
                    How It Works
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
                    Audit, Optimize, Build, Report
                  </Title>
                </motion.div>
              </Stack>
            </motion.div>

            <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="xl">
              {process.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 30 }}
                  animate={processInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                >
                  <Box
                    p="xl"
                    style={{
                      background: index === 0 ? 'linear-gradient(135deg, #0CCE6B 0%, #1F4FD8 100%)' : 'rgba(255, 255, 255, 0.04)',
                      borderRadius: 20,
                      border: index === 0 ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
                      height: '100%',
                      position: 'relative',
                      boxShadow: index === 0 ? '0 10px 30px rgba(12, 206, 107, 0.3)' : undefined,
                    }}
                  >
                    <Text
                      fw={800}
                      style={{
                        position: 'absolute',
                        top: 15,
                        right: 20,
                        fontSize: '3rem',
                        opacity: index === 0 ? 0.25 : 0.15,
                        color: index === 0 ? '#FFFFFF' : '#0CCE6B',
                        lineHeight: 1,
                      }}
                    >
                      {item.step}
                    </Text>
                    <Stack gap="md" style={{ position: 'relative' }}>
                      <Title order={3} size="h4" style={{ color: '#FFFFFF' }}>
                        {item.title}
                      </Title>
                      <Text
                        size="sm"
                        lh={1.7}
                        style={{ color: index === 0 ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.7)' }}
                      >
                        {item.description}
                      </Text>
                    </Stack>
                  </Box>
                </motion.div>
              ))}
            </SimpleGrid>
          </Container>
        </Box>

        {/* FAQ Section */}
        <Box
          component="section"
          py={100}
          style={{ background: '#0D1F4A' }}
          ref={faqRef}
        >
          <Container size="md">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={faqInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <Stack align="center" gap="lg" mb={60}>
                <Badge
                  size="lg"
                  radius="xl"
                  tt="uppercase"
                  fw={600}
                  style={{
                    background: 'rgba(12, 206, 107, 0.15)',
                    color: '#0CCE6B',
                    border: '1px solid rgba(12, 206, 107, 0.3)',
                    letterSpacing: '1px',
                    fontSize: '0.7rem',
                    padding: '10px 16px',
                  }}
                >
                  FAQ
                </Badge>
                <Title
                  order={2}
                  ta="center"
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    fontWeight: 700,
                    color: '#FFFFFF',
                  }}
                >
                  Local SEO Questions, Answered
                </Title>
                <Text size="lg" ta="center" maw={550} style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                  The things Escondido business owners ask us most before getting started.
                </Text>
              </Stack>

              <Accordion
                variant="separated"
                radius="lg"
                styles={{
                  item: {
                    background: '#0A1A3F',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  },
                  control: {
                    color: '#FFFFFF',
                  },
                  label: {
                    color: '#FFFFFF',
                    fontWeight: 600,
                  },
                  panel: {
                    color: '#A5B4CF',
                  },
                  chevron: {
                    color: '#0CCE6B',
                  },
                }}
              >
                {faqs.map((faq, index) => (
                  <Accordion.Item key={index} value={`faq-${index}`}>
                    <Accordion.Control>{faq.question}</Accordion.Control>
                    <Accordion.Panel>
                      <Text size="sm" lh={1.8}>
                        {faq.answer}
                      </Text>
                    </Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion>
            </motion.div>
          </Container>
        </Box>

        {/* CTA Section */}
        <Box
          component="section"
          py={100}
          style={{
            background: 'linear-gradient(135deg, #0A1A3F 0%, #0CCE6B 150%)',
            position: 'relative',
            overflow: 'hidden',
          }}
          ref={ctaRef}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              top: '-20%',
              right: '-10%',
              width: 400,
              height: 400,
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              pointerEvents: 'none',
            }}
          />

          <Container size="md" style={{ position: 'relative' }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <Stack align="center" gap="xl" ta="center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ThemeIcon
                    size={80}
                    radius="xl"
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                    }}
                  >
                    <IconMapPin size={40} color="#FFFFFF" stroke={1.5} />
                  </ThemeIcon>
                </motion.div>

                <Title
                  order={2}
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    fontWeight: 700,
                    color: '#FFFFFF',
                  }}
                >
                  Ready to Own Local Search in North County?
                </Title>

                <Text size="lg" maw={550} style={{ color: 'rgba(255, 255, 255, 0.85)' }} lh={1.8}>
                  Get a free local SEO report. We&apos;ll show you where you rank in the map pack today,
                  how your profile stacks up against nearby competitors, and the fastest path to the top three.
                </Text>

                <Group gap="md" mt="md">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <RequestReportButton reportType="seo" size="lg" variant="white">
                      Request Free Local SEO Report
                    </RequestReportButton>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Button
                      component={Link}
                      href="/contact"
                      size="lg"
                      radius="xl"
                      variant="outline"
                      styles={{
                        root: {
                          borderColor: 'rgba(255, 255, 255, 0.4)',
                          color: '#FFFFFF',
                        },
                      }}
                    >
                      Talk to Us
                    </Button>
                  </motion.div>
                </Group>

                <Text size="sm" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                  No commitment • Personalized report in 2-3 days
                </Text>
              </Stack>
            </motion.div>
          </Container>
        </Box>
      </main>
      <Footer />
    </>
  );
}
