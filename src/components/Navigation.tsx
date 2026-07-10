'use client';

import {
  Group,
  Button,
  Container,
  Burger,
  Drawer,
  Stack,
  Box,
  Text,
  Collapse,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { IconChevronDown, IconCode, IconDeviceMobile, IconShoppingCart, IconSearch, IconChartBar, IconMapPin, IconX, IconPhone } from '@tabler/icons-react';
import { DiscountBanner, useDiscountBanner } from './DiscountBanner';
import { trackEvent, EVENTS } from '@/lib/analytics';

const serviceSubLinks = [
  { label: 'Local SEO', href: '/services/local-seo', icon: IconMapPin },
  { label: 'SEO Services', href: '/services/seo-services', icon: IconSearch },
  { label: 'Conversion Optimization', href: '/services/conversion-optimization', icon: IconChartBar },
  { label: 'Web Development', href: '/services/web-development', icon: IconCode },
  { label: 'E-Commerce', href: '/services/ecommerce', icon: IconShoppingCart },
  { label: 'Mobile Apps', href: '/services/mobile-apps', icon: IconDeviceMobile },
];

const navLinks = [
  { label: 'SERVICES', href: '/services', hasDropdown: true },
  { label: 'CASE STUDIES', href: '/case-studies' },
  { label: 'BLOG', href: '/blog' },
  { label: 'PACKAGES', href: '/pricing' },
  { label: 'ABOUT', href: '/about' },
];

export function Navigation() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const { isVisible: bannerVisible, handleDismiss: dismissBanner, hasMounted } = useDiscountBanner();
  const scrollRef = useRef(false);

  // Throttled scroll handler to prevent flickering
  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 50;
          if (scrollRef.current !== scrolled) {
            scrollRef.current = scrolled;
            setIsScrolled(scrolled);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showBanner = hasMounted && bannerVisible && !isScrolled;

  return (
    <>
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
      }}
    >
      {/* Discount Banner - hides on scroll */}
      <DiscountBanner isVisible={showBanner} onDismiss={dismissBanner} />
      
      <div
        style={{
          padding: '16px 24px',
          // Hide navbar pill when mobile drawer is open
          opacity: opened ? 0 : 1,
          pointerEvents: opened ? 'none' : 'auto',
          transition: 'opacity 0.2s ease',
        }}
      >
      <Container size="xl">
        {/* Rounded pill navbar with gradient border */}
        <div
          style={{
            position: 'relative',
            borderRadius: 60,
            padding: 1, // Space for gradient border
            background: isScrolled 
              ? 'linear-gradient(135deg, rgba(77, 163, 255, 0.4) 0%, rgba(31, 79, 216, 0.2) 50%, rgba(77, 163, 255, 0.3) 100%)'
              : 'linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0.1) 100%)',
            boxShadow: isScrolled
              ? '0 4px 30px rgba(77, 163, 255, 0.15), 0 0 20px rgba(77, 163, 255, 0.1)'
              : '0 2px 20px rgba(0, 0, 0, 0.2)',
            transition: 'background 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
            transform: 'translateZ(0)',
            willChange: 'background, box-shadow',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(10, 26, 63, 0.95)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderRadius: 59,
              padding: '12px 24px',
            }}
          >
          <Group justify="space-between" align="center">
            {/* Logo */}
            <Link 
              href="/" 
              style={{ textDecoration: 'none' }}
              onClick={() => trackEvent(EVENTS.NAV_CLICK_LOGO)}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Image
                  src="/logo.png"
                  alt="Lucid Web Studios"
                  width={140}
                  height={45}
                  priority
                  style={{ height: 45, width: 'auto' }}
                />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <Group gap={40} visibleFrom="md">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  style={{ position: 'relative' }}
                  onMouseEnter={() => link.hasDropdown && setServicesOpen(true)}
                  onMouseLeave={() => link.hasDropdown && setServicesOpen(false)}
                >
                  {link.hasDropdown ? (
                    <>
                      <Group
                        gap={4}
                        style={{ cursor: 'pointer' }}
                      >
                        <Link
                          href={link.href}
                          style={{
                            textDecoration: 'none',
                            color: servicesOpen ? '#4DA3FF' : '#A5B4CF',
                            fontSize: '0.8rem',
                            fontWeight: 500,
                            letterSpacing: '0.5px',
                            transition: 'color 0.2s ease',
                          }}
                        >
                          {link.label}
                        </Link>
                        <motion.div
                          animate={{ rotate: servicesOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <IconChevronDown 
                            size={14} 
                            color={servicesOpen ? '#4DA3FF' : '#A5B4CF'}
                            style={{ transition: 'color 0.2s ease' }}
                          />
                        </motion.div>
                      </Group>
                      
                      {/* Dropdown Menu */}
                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            style={{
                              position: 'absolute',
                              top: 'calc(100% + 16px)',
                              left: '50%',
                              transform: 'translateX(-50%)',
                              minWidth: 280,
                              background: 'rgba(13, 31, 74, 0.98)',
                              backdropFilter: 'blur(20px)',
                              borderRadius: 16,
                              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3), 0 2px 10px rgba(0, 0, 0, 0.2)',
                              border: '1px solid rgba(255, 255, 255, 0.1)',
                              padding: '8px',
                              zIndex: 1001,
                            }}
                          >
                            {/* Arrow */}
                            <Box
                              style={{
                                position: 'absolute',
                                top: -6,
                                left: '50%',
                                transform: 'translateX(-50%) rotate(45deg)',
                                width: 12,
                                height: 12,
                                background: 'rgba(13, 31, 74, 0.98)',
                                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                                borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
                              }}
                            />
                            
                            <Stack gap={4}>
                              {serviceSubLinks.map((subLink, subIndex) => (
                                <motion.div
                                  key={subLink.href}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: subIndex * 0.05, duration: 0.2 }}
                                >
                                  <Link
                                    href={subLink.href}
                                    style={{ textDecoration: 'none' }}
                                    onClick={() => trackEvent(EVENTS.NAV_CLICK_DROPDOWN, { item: subLink.label })}
                                  >
                                    <motion.div
                                      whileHover={{ x: 4 }}
                                      transition={{ duration: 0.15 }}
                                    >
                                      <Group
                                        gap="sm"
                                        p="sm"
                                        style={{
                                          borderRadius: 10,
                                          transition: 'background 0.15s ease',
                                        }}
                                        onMouseEnter={(e) => {
                                          e.currentTarget.style.background = 'rgba(77, 163, 255, 0.15)';
                                        }}
                                        onMouseLeave={(e) => {
                                          e.currentTarget.style.background = 'transparent';
                                        }}
                                      >
                                        <Box
                                          style={{
                                            width: 36,
                                            height: 36,
                                            borderRadius: 10,
                                            background: 'linear-gradient(135deg, rgba(77, 163, 255, 0.2) 0%, rgba(31, 79, 216, 0.2) 100%)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                          }}
                                        >
                                          <subLink.icon size={18} color="#4DA3FF" stroke={1.5} />
                                        </Box>
                                        <Text
                                          size="sm"
                                          fw={500}
                                          style={{ color: '#FFFFFF', whiteSpace: 'nowrap' }}
                                        >
                                          {subLink.label}
                                        </Text>
                                      </Group>
                                    </motion.div>
                                  </Link>
                                </motion.div>
                              ))}
                            </Stack>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      style={{
                        textDecoration: 'none',
                        color: '#A5B4CF',
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        letterSpacing: '0.5px',
                        transition: 'color 0.2s ease',
                      }}
                      onClick={() => trackEvent(EVENTS.NAV_CLICK_MENU_ITEM, { item: link.label })}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#4DA3FF';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#A5B4CF';
                      }}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </Group>

            {/* CTA Button */}
            <Group gap="md">
              <Box
                component={Link}
                href="tel:+18582154894"
                visibleFrom="md"
                onClick={() => trackEvent(EVENTS.NAV_CLICK_MENU_ITEM, { item: 'phone' })}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  textDecoration: 'none',
                  color: '#A5B4CF',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  letterSpacing: '0.5px',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#4DA3FF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#A5B4CF';
                }}
              >
                <IconPhone size={15} stroke={1.5} />
                +1 858-215-4894
              </Box>
              <Button
                component={Link}
                href="/contact"
                radius="xl"
                visibleFrom="sm"
                onClick={() => trackEvent(EVENTS.CTA_CLICK_CONTACT, { location: 'nav' })}
                styles={{
                  root: {
                    background: 'linear-gradient(135deg, #1F4FD8 0%, #4DA3FF 100%)',
                    border: 'none',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      boxShadow: '0 4px 20px rgba(77, 163, 255, 0.4)',
                      transform: 'scale(1.05)',
                    },
                  },
                }}
              >
                Let&apos;s talk
              </Button>
              <Burger
                opened={opened}
                onClick={() => {
                  toggle();
                  trackEvent(opened ? EVENTS.NAV_CLOSE_MOBILE_MENU : EVENTS.NAV_OPEN_MOBILE_MENU);
                }}
                hiddenFrom="md"
                color="#FFFFFF"
                size="sm"
              />
            </Group>
          </Group>
          </div>
        </div>
      </Container>
      </div>
    </header>

      {/* Mobile Drawer */}
      <Drawer
        opened={opened}
        onClose={() => {
          close();
          setMobileServicesOpen(false);
          trackEvent(EVENTS.NAV_CLOSE_MOBILE_MENU);
        }}
        size="100%"
        padding="xl"
        hiddenFrom="md"
        withCloseButton={false}
        transitionProps={{ duration: 200 }}
        zIndex={1100}
        styles={{
          content: { background: '#0A1A3F' },
          body: { background: '#0A1A3F', paddingTop: 16 },
          header: { display: 'none' },
        }}
      >
        {/* Custom Header */}
        <Group justify="space-between" align="center" mb="xl" style={{ padding: '0' }}>
          <Link 
            href="/" 
            onClick={() => {
              close();
              trackEvent(EVENTS.NAV_CLICK_LOGO);
            }}
            style={{ textDecoration: 'none' }}
          >
            <Image
              src="/logo.png"
              alt="Lucid Web Studios"
              width={120}
              height={40}
              style={{ height: 40, width: 'auto' }}
            />
          </Link>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => {
              close();
              setMobileServicesOpen(false);
              trackEvent(EVENTS.NAV_CLOSE_MOBILE_MENU);
            }}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 8,
            }}
          >
            <IconX size={28} color="#FFFFFF" stroke={2} />
          </button>
        </Group>

        <Stack gap="xl">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.3 }}
                >
                  {link.hasDropdown ? (
                    <Box>
                      <Group
                        justify="space-between"
                        style={{ cursor: 'pointer' }}
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      >
                        <Text
                          style={{
                            color: '#FFFFFF',
                            fontSize: '1.25rem',
                            fontWeight: 600,
                          }}
                        >
                          {link.label}
                        </Text>
                        <motion.div
                          animate={{ rotate: mobileServicesOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <IconChevronDown size={20} color="#FFFFFF" />
                        </motion.div>
                      </Group>
                      
                      <Collapse in={mobileServicesOpen}>
                        <Stack gap="md" mt="md" ml="md">
                          {serviceSubLinks.map((subLink, subIndex) => (
                            <motion.div
                              key={subLink.href}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: mobileServicesOpen ? 1 : 0, x: mobileServicesOpen ? 0 : -10 }}
                              transition={{ delay: subIndex * 0.05, duration: 0.2 }}
                            >
                              <Link
                                href={subLink.href}
                                onClick={() => {
                                  close();
                                  trackEvent(EVENTS.NAV_CLICK_DROPDOWN, { item: subLink.label, source: 'mobile' });
                                }}
                                style={{ textDecoration: 'none' }}
                              >
                                <Group gap="sm">
                                  <Box
                                    style={{
                                      width: 32,
                                      height: 32,
                                      borderRadius: 8,
                                      background: 'linear-gradient(135deg, rgba(77, 163, 255, 0.2) 0%, rgba(31, 79, 216, 0.2) 100%)',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                    }}
                                  >
                                    <subLink.icon size={16} color="#4DA3FF" stroke={1.5} />
                                  </Box>
                                  <Text
                                    size="md"
                                    fw={500}
                                    style={{ color: '#A5B4CF' }}
                                  >
                                    {subLink.label}
                                  </Text>
                                </Group>
                              </Link>
                            </motion.div>
                          ))}
                          
                          {/* View All Services link */}
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: mobileServicesOpen ? 1 : 0 }}
                            transition={{ delay: 0.2, duration: 0.2 }}
                          >
                            <Link
                              href="/services"
                              onClick={() => {
                                close();
                                trackEvent(EVENTS.NAV_CLICK_MENU_ITEM, { item: 'View All Services', source: 'mobile' });
                              }}
                              style={{ textDecoration: 'none' }}
                            >
                              <Text
                                size="sm"
                                fw={600}
                                style={{ color: '#1F4FD8' }}
                              >
                                View All Services →
                              </Text>
                            </Link>
                          </motion.div>
                        </Stack>
                      </Collapse>
                    </Box>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => {
                        close();
                        trackEvent(EVENTS.NAV_CLICK_MENU_ITEM, { item: link.label, source: 'mobile' });
                      }}
                      style={{
                        textDecoration: 'none',
                        color: '#FFFFFF',
                        fontSize: '1.25rem',
                        fontWeight: 600,
                      }}
                    >
                      {link.label}
                    </Link>
                  )}
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.3 }}
              >
                <Button
                  radius="xl"
                  size="lg"
                  mt="xl"
                  fullWidth
                  component={Link}
                  href="/contact"
                  onClick={() => {
                    close();
                    trackEvent(EVENTS.CTA_CLICK_CONTACT, { location: 'mobile_nav' });
                  }}
                  styles={{
                    root: {
                      background: 'linear-gradient(135deg, #1F4FD8 0%, #4DA3FF 100%)',
                      border: 'none',
                    },
                  }}
                >
                  Let&apos;s talk
                </Button>
                <Box
                  component={Link}
                  href="tel:+18582154894"
                  onClick={() => {
                    close();
                    trackEvent(EVENTS.NAV_CLICK_MENU_ITEM, { item: 'phone', source: 'mobile' });
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    marginTop: 16,
                    textDecoration: 'none',
                    color: '#A5B4CF',
                    fontSize: '1rem',
                    fontWeight: 500,
                  }}
                >
                  <IconPhone size={18} stroke={1.5} />
                  +1 858-215-4894
                </Box>
              </motion.div>
            </Stack>
      </Drawer>
    </>
  );
}
