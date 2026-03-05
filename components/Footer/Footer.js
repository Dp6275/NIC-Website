import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdOutlineEmail, MdOutlinePhone, MdOutlineLocationOn } from "react-icons/md";
import "./Footer.css";

const akira   = { fontFamily: "'Akira Expanded', sans-serif" };
const poppins = { fontFamily: "'Poppins', sans-serif" };

const quickLinks = [
  { label: "Home",       href: "/#home"    },
  { label: "About",      href: "/#about"   },
  { label: "HackForge",  href: "/hackforge"},
  { label: "The Crew",   href: "/#team"    },
  { label: "Gallery",    href: "/#gallery" },
];

const socials = [
  { icon: FaInstagram, href: "https://www.instagram.com/nic_srm_vdp/?locale=hi_IN&hl=en", label: "Instagram", color: "#ef4444" },
  { icon: FaFacebook,  href: "#",  label: "Facebook",  color: "#f87171" },
  { icon: FaLinkedin,  href: "#",  label: "LinkedIn",  color: "#fca5a5" },
];

export default function Footer() {
  return (
    <footer className="footer-root">
      {/* Top gradient rule */}
      <div className="footer-top-rule" />

      <div className="footer-grid">
        {/* ── Col 1: Brand ───────────────────────────────────────── */}
        <div className="footer-brand">
          <Link href="/">
            <Image
              src="/nic_newlogo.png"
              alt="NIC Logo"
              width={130}
              height={40}
              className="footer-logo-img"
            />
          </Link>
          <p className="footer-tagline" style={poppins}>
            NextGen Intelligence Club — building tomorrow&apos;s
            innovators at SRM Vadapalani.
          </p>
          <div className="footer-socials">
            {socials.map(({ icon: Icon, href, label, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="footer-social-btn"
                style={{ "--social-color": color }}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* ── Col 2: Quick links ─────────────────────────────────── */}
        <div className="footer-col">
          <h3 className="footer-col-title" style={akira}>Quick Links</h3>
          <ul className="footer-links">
            {quickLinks.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className="footer-link" style={poppins}>
                  <span className="footer-link-dot" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Col 3: Contact ─────────────────────────────────────── */}
        <div className="footer-col">
          <h3 className="footer-col-title" style={akira}>Contact Us</h3>
          <ul className="footer-contact-list">
            <li>
              <MdOutlinePhone size={15} className="footer-contact-icon" />
              <a href="tel:04443969966" style={poppins}>044 4396 9966</a>
            </li>
            <li>
              <MdOutlineEmail size={15} className="footer-contact-icon" />
              <a href="mailto:nicsrmvdp@gmail.com" style={poppins}>nicsrmvdp@gmail.com</a>
            </li>
            <li className="footer-address">
              <MdOutlineLocationOn size={15} className="footer-contact-icon footer-contact-icon--top" />
              <span style={poppins}>
                C Block No.1, Jawaharlal Nehru Rd,<br />
                Vadapalani, Chennai,<br />
                Tamil Nadu 600026
              </span>
            </li>
          </ul>
        </div>

        {/* ── Col 4: Map ─────────────────────────────────────────── */}
        <div className="footer-col footer-map-col">
          <h3 className="footer-col-title" style={akira}>Find Us</h3>
          <div className="footer-map-wrap">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4079.983059147238!2d80.20785439565071!3d13.051764926514947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5266ea218fc7e3%3A0x70bbbca6edfc9243!2sSRM%20University%20Vadapalani%20City%20Campus!5e0!3m2!1sen!2sin!4v1723792520484!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              title="SRM Vadapalani Map"
            />
          </div>
        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────────── */}
      <div className="footer-bottom-bar">
        <p style={poppins}>© 2024 NextGen Intelligence Club. All rights reserved.</p>
        <p style={poppins} className="footer-bottom-right">
          Built with ♥ by NIC
        </p>
      </div>
    </footer>
  );
}
