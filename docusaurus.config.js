// @ts-check

// The 4SCH version these guides describe. Change it in package.json only
const {version} = require('./package.json');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '4SCH Docs',
  tagline: '4SCH School Management System',
  url: 'https://docs.4sch.com',
  baseUrl: '/',
  // GitHub Pages serves every page with a slash at the end, so links and canonical addresses use it too
  trailingSlash: true,
  favicon: 'img/favicon.ico',
  organizationName: '4SCH-SAAS',
  projectName: 'docs',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  headTags: [
    // Google Analytics
    {
      tagName: 'script',
      attributes: {
        src: 'https://www.googletagmanager.com/gtag/js?id=G-G88EVMC8K4',
        async: 'async',
      },
    },
    {
      tagName: 'script',
      attributes: {},
      innerHTML: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        // Only count visits: nothing for advertising, and never what people type into forms
        gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
        gtag('js', new Date());
        
        // Configure GA4 with enhanced measurement
        gtag('config', 'G-G88EVMC8K4', {
          'send_page_view': true,
          'anonymize_ip': true,
          'cookie_flags': 'SameSite=None;Secure',
          'custom_map': {
            'dimension1': 'user_role',
            'dimension2': 'documentation_section',
            'dimension3': 'guide_type'
          }
        });
        
        // Track documentation-specific events
        document.addEventListener('DOMContentLoaded', function() {
          // Track guide section views
          const pathParts = window.location.pathname.split('/');
          if (pathParts.includes('guides')) {
            gtag('event', 'guide_view', {
              'guide_type': pathParts[pathParts.indexOf('guides') + 1] || 'unknown',
              'page_path': window.location.pathname
            });
          }
          
          // Track search usage
          document.addEventListener('click', function(e) {
            if (e.target.closest('.DocSearch') || e.target.closest('[class*="search"]')) {
              gtag('event', 'search_open', {
                'event_category': 'engagement',
                'event_label': 'documentation_search'
              });
            }
          });
          
          // Track external link clicks
          document.addEventListener('click', function(e) {
            const link = e.target.closest('a');
            if (link && link.hostname !== window.location.hostname) {
              gtag('event', 'click', {
                'event_category': 'outbound',
                'event_label': link.href,
                'transport_type': 'beacon'
              });
            }
          });
          
          // Track code snippet copies
          document.addEventListener('click', function(e) {
            if (e.target.closest('button[class*="copy"]') || e.target.closest('.copyButton')) {
              gtag('event', 'code_copy', {
                'event_category': 'engagement',
                'event_label': 'code_snippet_copied'
              });
            }
          });
          
          // Track download clicks
          document.addEventListener('click', function(e) {
            const link = e.target.closest('a');
            if (link && (link.href.includes('/download') || link.download)) {
              gtag('event', 'file_download', {
                'event_category': 'downloads',
                'event_label': link.href,
                'file_name': link.download || link.href.split('/').pop()
              });
            }
          });
          
          // Track video interactions
          document.addEventListener('play', function(e) {
            if (e.target.tagName === 'VIDEO') {
              gtag('event', 'video_start', {
                'event_category': 'video',
                'event_label': e.target.src || e.target.currentSrc || 'embedded_video',
                'video_title': e.target.title || 'untitled'
              });
            }
          }, true);
          
          document.addEventListener('pause', function(e) {
            if (e.target.tagName === 'VIDEO') {
              const percentWatched = Math.round((e.target.currentTime / e.target.duration) * 100);
              gtag('event', 'video_pause', {
                'event_category': 'video',
                'event_label': e.target.src || e.target.currentSrc,
                'value': percentWatched
              });
            }
          }, true);
          
          document.addEventListener('ended', function(e) {
            if (e.target.tagName === 'VIDEO') {
              gtag('event', 'video_complete', {
                'event_category': 'video',
                'event_label': e.target.src || e.target.currentSrc,
                'video_title': e.target.title || 'untitled'
              });
            }
          }, true);
          
          // Track form interactions
          document.addEventListener('submit', function(e) {
            const form = e.target;
            if (form.tagName === 'FORM') {
              gtag('event', 'form_submit', {
                'event_category': 'forms',
                'event_label': form.id || form.name || 'unnamed_form',
                'form_destination': form.action || window.location.href
              });
            }
          });
          
          // Track contact support interactions
          document.addEventListener('click', function(e) {
            const link = e.target.closest('a');
            if (link && (link.href.includes('contact') || link.href.includes('support'))) {
              gtag('event', 'contact_support', {
                'event_category': 'support',
                'event_label': link.href,
                'page_location': window.location.pathname
              });
            }
          });
          
          // Track scroll depth (25%, 50%, 75%, 100%)
          let scrollDepths = {25: false, 50: false, 75: false, 100: false};
          let ticking = false;
          
          window.addEventListener('scroll', function() {
            if (!ticking) {
              window.requestAnimationFrame(function() {
                const scrollPercent = Math.round(
                  ((window.scrollY + window.innerHeight) / document.documentElement.scrollHeight) * 100
                );
                
                [25, 50, 75, 100].forEach(function(depth) {
                  if (scrollPercent >= depth && !scrollDepths[depth]) {
                    scrollDepths[depth] = true;
                    gtag('event', 'scroll_depth', {
                      'event_category': 'engagement',
                      'event_label': depth + '%',
                      'value': depth,
                      'page_path': window.location.pathname
                    });
                  }
                });
                
                ticking = false;
              });
              ticking = true;
            }
          });
          
          // Track time on page (after 10, 30, 60, 120 seconds)
          const timeMarkers = [10, 30, 60, 120];
          timeMarkers.forEach(function(seconds) {
            setTimeout(function() {
              gtag('event', 'time_on_page', {
                'event_category': 'engagement',
                'event_label': seconds + '_seconds',
                'value': seconds,
                'page_path': window.location.pathname
              });
            }, seconds * 1000);
          });
          
          // Track navigation clicks (sidebar, navbar, footer)
          document.addEventListener('click', function(e) {
            const link = e.target.closest('a');
            if (link && link.hostname === window.location.hostname) {
              let navType = 'content';
              
              if (link.closest('nav') || link.closest('[class*="navbar"]')) {
                navType = 'navbar';
              } else if (link.closest('aside') || link.closest('[class*="sidebar"]')) {
                navType = 'sidebar';
              } else if (link.closest('footer')) {
                navType = 'footer';
              } else if (link.closest('[class*="toc"]') || link.closest('[class*="TableOfContents"]')) {
                navType = 'table_of_contents';
              }
              
              gtag('event', 'navigation_click', {
                'event_category': 'navigation',
                'event_label': navType,
                'link_text': link.innerText.substring(0, 50),
                'link_url': link.href
              });
            }
          });
          
          // Track interactive diagram usage
          document.addEventListener('click', function(e) {
            if (e.target.closest('[class*="mermaid"]') || 
                e.target.closest('iframe[src*="interactive-diagrams"]')) {
              gtag('event', 'diagram_interaction', {
                'event_category': 'engagement',
                'event_label': 'interactive_diagram',
                'page_path': window.location.pathname
              });
            }
          });
          
          // Track FAQ expansions
          document.addEventListener('click', function(e) {
            const details = e.target.closest('details');
            if (details) {
              gtag('event', 'faq_expand', {
                'event_category': 'engagement',
                'event_label': details.querySelector('summary')?.innerText?.substring(0, 100) || 'unknown',
                'page_path': window.location.pathname
              });
            }
          });
          
          // Track "Back to top" clicks
          document.addEventListener('click', function(e) {
            const link = e.target.closest('a');
            if (link && (link.href.includes('#top') || link.getAttribute('aria-label')?.toLowerCase().includes('back to top'))) {
              gtag('event', 'back_to_top', {
                'event_category': 'navigation',
                'scroll_position': window.scrollY
              });
            }
          });
        });
      `,
    },
    {
      tagName: 'meta',
      attributes: {
        property: 'og:type',
        content: 'website',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        property: 'og:site_name',
        content: '4SCH Documentation',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#2e8555',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'apple-mobile-web-app-capable',
        content: 'yes',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'apple-mobile-web-app-status-bar-style',
        content: 'black-translucent',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'manifest',
        href: '/manifest.json',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'search',
        type: 'application/opensearchdescription+xml',
        title: 'Search 4SCH Docs',
        href: '/opensearch.xml',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'format-detection',
        content: 'telephone=no',
      },
    },
    {
      // Facts only: search engines punish ratings or prices that are not shown on the page
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': 'https://ng.4sch.com#organization',
            name: '4SCH',
            url: 'https://ng.4sch.com',
            logo: 'https://docs.4sch.com/img/og-image-square.png',
            sameAs: [
              'https://facebook.com/ng4sch',
              'https://twitter.com/ng4sch',
              'https://instagram.com/ng4sch',
              'https://youtube.com/@ng4sch',
            ],
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'customer support',
              telephone: '+2347041518843',
              email: 'support@ng.4sch.com',
              url: 'https://docs.4sch.com/support/contact-support/',
            },
          },
          {
            '@type': 'WebSite',
            '@id': 'https://docs.4sch.com#website',
            name: '4SCH Docs',
            url: 'https://docs.4sch.com/',
            publisher: {'@id': 'https://ng.4sch.com#organization'},
          },
        ],
      }),
    },
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
  themes: ['@docusaurus/theme-mermaid'],
  plugins: [
    [
      '@docusaurus/plugin-ideal-image',
      {
        quality: 70,
        max: 1400,
        min: 400,
        steps: 4,
        disableInDev: false,
      },
    ],
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        indexDocs: true,
        indexBlog: true,
        indexPages: false,
        docsRouteBasePath: '/',
      },
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        createRedirects(existingPath) {
          // Existing changelog redirect
          if (existingPath.includes('/changelog')) {
            return [existingPath.replace('/changelog', '/blog')];
          }
          
          // Fix guide naming mismatches (navbar uses -guide suffix, files don't)
          const guideRedirects = {
            '/guides/teachers': ['/guides/teacher-guide'],
            '/guides/parents': ['/guides/parent-guide'],
            '/guides/students': ['/guides/student-guide'],
            '/guides/non-teaching-staff': ['/guides/non-teaching-staff-guide'],
            '/guides/accountant': ['/guides/accountant-guide'],
            '/guides/driver': ['/guides/driver-guide'],
          };
          
          if (guideRedirects[existingPath]) {
            return guideRedirects[existingPath];
          }
          
          return undefined;
        },
      },
    ],
  ],
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */ (
        {
          docs: {
            routeBasePath: '/',
            sidebarPath: require.resolve('./sidebars.js'),
            editCurrentVersion: false,
            showLastUpdateTime: true,
            showLastUpdateAuthor: false,
            // Versioning configuration
            includeCurrentVersion: true,
            lastVersion: 'current',
            versions: {
              current: {
                label: `v${version}`,
                path: '',
              },
            },
          },
          blog: {
            routeBasePath: 'changelog',
            showReadingTime: true,
            blogTitle: 'Release Notes & Updates',
            blogDescription: 'Stay updated with the latest features, improvements, and fixes in 4SCH.',
            postsPerPage: 10,
            blogSidebarTitle: 'Recent Updates',
            blogSidebarCount: 'ALL',
            feedOptions: {
              type: 'all',
              title: '4SCH Documentation Updates',
              description: 'Latest updates and release notes for 4SCH School Management System',
              copyright: `Copyright © ${new Date().getFullYear()} 4SCH`,
              language: 'en',
            },
          },
          pages: false,
          theme: {
            customCss: require.resolve('./src/css/custom.css'),
          },
          sitemap: {
            changefreq: 'weekly',
            priority: 0.5,
            lastmod: 'date',
            ignorePatterns: ['/search/**', '/tags/**', '/changelog/tags/**', '/changelog/archive/**', '/changelog/authors/**'],
            filename: 'sitemap.xml',
          },
        }
      ),
    ],
  ],
  themeConfig: /** @type {import('@docusaurus/preset-classic').ThemeConfig} */ ({
    navbar: {
      title: '4SCH Docs',
      logo: {
        alt: '4SCH Logo',
        src: 'img/logo.svg',
      },
      items: [
        {to: '/', label: 'Docs', position: 'left'},
        {
          type: 'dropdown',
          label: 'Guides',
          position: 'left',
          items: [
            {label: '🎓 For School Admins', to: '/guides/school-admin'},
            {label: '👥 For Teachers', to: '/guides/teacher-guide'},
            {label: '👨‍👩‍👧‍👦 For Parents', to: '/guides/parent-guide'},
            {label: '📚 For Students', to: '/guides/student-guide'},
            {label: '💼 For Support Staff', to: '/guides/non-teaching-staff-guide'},
            {label: '🚌 For Drivers', to: '/guides/driver-guide'},
            {label: '💰 For Accountants', to: '/guides/accountant-guide'},
            {type: 'html', value: '<hr style="margin: 0.3rem 0;">'},
            {label: '📖 All Documentation', to: '/'},
          ],
        },
        {to: '/intro/learn-by-video', label: 'Videos', position: 'left'},
        {to: '/changelog', label: "What's New", position: 'left'},
        {to: '/support/faq', label: 'Support', position: 'left'},
        {
          type: 'docsVersion',
          to: '/changelog',
          position: 'right',
        },
        {href: 'https://ng.4sch.com/?openRegister=true', label: 'Register School', position: 'right'},
        {href: 'https://4sch.com', label: '4SCH Home', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {label: 'Overview', to: '/'},
            {label: 'Quick Start', to: '/intro/quick-start'},
            {label: 'Getting Started', to: '/intro/getting-started'},
            {label: 'User Roles', to: '/intro/user-roles'},
          ],
        },
        {
          title: 'Support',
          items: [
            {label: 'FAQ', to: '/support/faq'},
            {label: 'Troubleshooting', to: '/support/troubleshooting'},
            {label: 'Contact Support', to: '/support/contact-support'},
          ],
        },
        {
          title: 'Connect',
          items: [
            {label: 'Register Your School', href: 'https://ng.4sch.com/?openRegister=true'},
            {label: '4SCH Home', href: 'https://4sch.com'},
            {label: 'WhatsApp: +234 704 151 8843', href: 'https://wa.me/2347041518843'},
          ],
        },
        {
          title: 'Follow Us @ng4sch',
          items: [
            {label: '📘 Facebook', href: 'https://facebook.com/ng4sch'},
            {label: '🐦 Twitter/X', href: 'https://twitter.com/ng4sch'},
            {label: '📸 Instagram', href: 'https://instagram.com/ng4sch'},
            {label: '📹 YouTube', href: 'https://youtube.com/@ng4sch'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 4SCH - Online School Manager.`,
    },
    prism: {
      additionalLanguages: ['bash', 'json']
    },
    metadata: [
      {name: 'author', content: '4SCH'},
      {name: 'robots', content: 'max-snippet:-1, max-image-preview:large, max-video-preview:-1'},
      {name: 'mobile-web-app-capable', content: 'yes'},
    ],
    image: 'img/og-image.png',
    algolia: false,
    announcementBar: {
      id: 'support_us',
      content: '📚 New to 4SCH? Start with our <a target="_blank" rel="noopener noreferrer" href="/intro/quick-start">Quick Start Guide</a>',
      backgroundColor: '#fafbfc',
      textColor: '#091E42',
      isCloseable: true,
    },
  }),
};

module.exports = config;

module.exports.plugins = module.exports.plugins || [];
module.exports.plugins.push(function(context, options) {
  return {
    name: 'docusaurus-plugin-seo',
    injectHtmlTags() {
      return {
        headTags: [
          {
            tagName: 'link',
            attributes: {
              rel: 'dns-prefetch',
              href: '//fonts.googleapis.com',
            },
          },
        ],
      };
    },
  };
});
