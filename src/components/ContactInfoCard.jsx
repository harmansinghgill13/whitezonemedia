import './ContactInfoCard.css'

/**
 * ContactInfoCard — 3D tilting "glass" card for the Contact page.
 * Rendered with the site's pink→orange brand gradient and a frosted
 * glass overlay; on hover the card tilts in 3D, the stacked logo
 * circles fan out, and the social buttons pop forward.
 */

const LocationIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const CallIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

const InstagramPath = () => (
  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
)

const FacebookPath = () => (
  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
)

const XPath = () => (
  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
)

const LinkedInPath = () => (
  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
)

const infoItems = [
  {
    label: 'Office address',
    value: 'Office no. 416 A, Wonder Mall, Katla, Sector 7, Alwar, Rajasthan 301001',
    href: null,
    icon: <LocationIcon />,
  },
  {
    label: 'Email',
    value: 'sales@whitezonemedia.com',
    href: 'mailto:sales@whitezonemedia.com',
    icon: <MailIcon />,
  },
  {
    label: 'Phone',
    value: '+91 - 9828605847',
    href: 'tel:+919828605847',
    icon: <CallIcon />,
  },
]

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/whitezonemedia/', path: <InstagramPath /> },
  { label: 'Facebook', href: 'https://facebook.com/whitezonemedia', path: <FacebookPath /> },
  { label: 'X', href: 'https://x.com/whitezonemedia', path: <XPath /> },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/whitezonemedia/', path: <LinkedInPath /> },
]

// Google Maps search for the office (also used by the map below)
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=27.56443391882501,76.60938286705485'

export default function ContactInfoCard() {
  return (
    <div className="cinfo-parent">
      <div className="cinfo-card">
        <div className="cinfo-logo" aria-hidden="true">
          <span className="cinfo-circle cinfo-circle-1" />
          <span className="cinfo-circle cinfo-circle-2" />
          <span className="cinfo-circle cinfo-circle-3" />
          <span className="cinfo-circle cinfo-circle-4" />
          <span className="cinfo-circle cinfo-circle-5">W</span>
        </div>
        <div className="cinfo-glass" aria-hidden="true" />

        <div className="cinfo-content">
          <h3 className="cinfo-heading">Contact Info</h3>
          <div className="cinfo-items">
            {infoItems.map((item) => (
              <div className="cinfo-item" key={item.label}>
                <span className="cinfo-item-icon">{item.icon}</span>
                <div className="cinfo-item-text">
                  <span className="cinfo-item-label">{item.label}</span>
                  {item.href ? (
                    <a className="cinfo-item-link" href={item.href}>{item.value}</a>
                  ) : (
                    <p className="cinfo-item-value">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cinfo-bottom">
          <div className="cinfo-socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cinfo-social-btn"
                aria-label={s.label}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  {s.path}
                </svg>
              </a>
            ))}
          </div>
          <a className="cinfo-view-more" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
            <span>View More</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}
