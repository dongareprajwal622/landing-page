import { useState } from 'react'
import {
  Sparkles,
  Zap,
  ShieldCheck,
  FileSearch,
  BarChart3,
  MousePointerClick,
  Share2,
  BookOpen,
  Layout,
  TrendingUp,
  Lightbulb,
  Film,
} from 'lucide-react'
import {
  FaXTwitter,
  FaSquareFacebook,
  FaYoutube,
  FaPinterest,
  FaWhatsapp,
  FaInstagram,
} from 'react-icons/fa6'
import './App.css'
import osumareLogo from './assets/Osumare Logo.png'
import broImg from './assets/bro.png'
import arrowImg from './assets/arrow.png'
import naviImg from './assets/navigation.png'
import homeImg from './assets/home.png'
import VideoImg from './assets/Video.png'
import icon1 from './assets/icon1.png'
import icon2 from './assets/icon2.png'
import icon3 from './assets/icon3.png'
import icon4 from './assets/icon4.png'
import icon5 from './assets/icon5.png'
import icon6 from './assets/icon6.png'
import icon7 from './assets/icon7.png'
import icon8 from './assets/icon8.png'






const services = [
  {
    icon: <BarChart3 size={24} color="#1685e5" fill="#1685e5" />,
    title: 'Automotive SEO',
    desc: 'Drive your success with Automotive SEO. Ignite online visibility and outrace the competition. Accelerate your business growth today.',
  },
  {
    icon: <MousePointerClick size={24} color="#1685e5" fill="#1685e5" />,
    title: 'PPC Precision',
    desc: 'Maximize visibility and drive quality traffic with meticulously targeted Pay-Per-Click campaigns.',
  },
  {
    icon: <Share2 size={24} color="#1685e5" fill="#1685e5" />,
    title: 'Social Acceleration',
    desc: "Engage and influence your audience across social media platforms, amplifying your brand's presence and connection.",
  },
  {
    icon: <BookOpen size={24} color="#1685e5" fill="#1685e5" />,
    title: 'Content Excellence',
    desc: 'Craft compelling, automotive-specific content that resonates with enthusiasts and drives engagement.',
  },
  {
    icon: <Layout size={24} color="#1685e5" />,
    title: 'Web Design',
    desc: 'Transform visitors into customers with high-performance websites designed for seamless user experiences and increased conversions.',
  },
  {
    icon: <TrendingUp size={24} color="#1685e5" />,
    title: 'Data-Driven Insights',
    desc: 'Leverage data to refine your strategies, making informed decisions that drive revenue growth.',
  },
  {
    icon: <Lightbulb size={24} color="#1685e5" fill="#1685e5" />,
    title: 'End-to-End Solutions',
    desc: 'From initial awareness to post-purchase loyalty, we offer full-funnel solutions that guide customers through every step of their journey.',
  },
  {
    icon: <Film size={24} color="#1685e5" />,
    title: 'Video Marketing',
    desc: 'Unleash the Power of Video Marketing: Captivate, Engage, and Elevate Your Brand with Compelling Visual Stories.',
  },
]

const insights = [
  {
    icon: <Sparkles size={22} color="#1685e5" fill="#1685e5" />,
    title: 'Market Trends Analysis',
    desc: 'Predictive insights to guide real estate strategies.',
  },
  {
    icon: <Zap size={22} color="#1685e5" fill="#1685e5" />,
    title: 'Targeted Buyer Persona',
    desc: 'Understand and connect with your ideal property buyers.',
  },
  {
    icon: <ShieldCheck size={22} color="#1685e5" fill="#1685e5" />,
    title: 'Competitor Insights',
    desc: 'Stand out in the property market with informed strategies.',
  },
  {
    icon: <FileSearch size={22} color="#1685e5" />,
    title: 'Visual Content Appeal',
    desc: 'Captivate buyers with appealing visuals and immersive experiences.',
  },
]

const inquiryFeatures = [
  {
    icon: icon1,
    title: 'Call-to-Action Optimization',
    desc: 'Our carefully crafted CTAs guide potential buyers through the property journey, enhancing engagement and conversion rates.',
  },
  {
    icon: icon2,
    title: 'Landing Page Efficiency',
    desc: 'Tailored landing pages designed for maximum property lead conversion. They provide seamless user experiences and clear pathways for inquiry submission.',
  },
  {
    icon: icon3,
    title: 'Social Proof Utilization',
    desc: 'Leverage the power of testimonials and success stories from satisfied buyers to build trust and credibility, encouraging hesitant prospects to take action.',
  },
  {
    icon: icon4,
    title: 'Mobile-Friendly Experience',
    desc: 'With a responsive design approach, our strategies ensure a seamless browsing experience across all devices. This responsiveness enhances engagement and conversions by accommodating the preferences of on-the-go property seekers.',
  },
]

const expertiseFeatures = [
  {
    icon: icon5,
    title: 'Effective CTAs',
    desc: 'See how our strategic CTAs drove a significant increase in property inquiries and accelerated sales for a real estate agency.',
  },
  {
    icon: icon6,
    title: 'Conversion-Optimized Landing Pages',
    desc: 'Explore a case study where our landing page optimization increased property lead conversion rates by 30%.',
  },
  {
    icon: icon7,
    title: 'Trust Building with Social Proof',
    desc: 'Discover how leveraging client testimonials boosted buyer confidence, leading to higher conversion rates for a property development project.',
  },
  {
    icon: icon8,
    title: 'Mobile-First Success',
    desc: 'Learn how our mobile-responsive design approach resulted in a 25% increase in inquiries from mobile users for a real estate agency.',
  },
]

const faqs = [
  {
    question: '1. How does Osumare measure campaign success?',
    answer:
      'We believe in measurable results. Our data-driven approach means that every campaign’s performance is tracked, analyzed, and refined for optimal outcomes. We provide regular reports that detail key metrics, giving you clear insights into how our strategies are driving growth for your brand.',
  },
  {
    question: '2. How do you target real estate buyers online?',
    answer:
      'We pinpoint your audience with precision using buyer personas, search intent, geographic targeting, and behavioral data—ensuring your marketing efforts reach those most likely to engage with your brand.',
  },
  {
    question: '3. Can you help optimize our existing landing pages?',
    answer:
      'Yes. We audit your current pages, improve copy and layout hierarchy, sharpen CTAs, and ensure mobile responsiveness to maximize inquiry-to-conversion rates.',
  },
]

function App() {
  const [openFaq, setOpenFaq] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })

 const handleChange = (e) => {
  const { name, value } = e.target

  if (name === 'phone') {
    const onlyDigits = value.replace(/\D/g, '').slice(0, 10)
    setFormData({ ...formData, phone: onlyDigits })
    return
  }

  setFormData({ ...formData, [name]: value })
}

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you! Our team will connect with you shortly.')
    setFormData({ name: '', phone: '', email: '', message: '' })
  }

  return (
    <main>
      <header className="header">
        <div className="logo">
          <img src={osumareLogo} alt="Osumare Marketing Solutions" />
        </div>

        <a href="#contact" className="contact-btn">
          Contact Us
        </a>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1>
            Elevate <span>Real Estate Success</span> with
            <br /> Osumare's Digital Expertise
          </h1>

          <p>
            Tailored Solutions for Thriving in the Digital Real Estate Landscape
          </p>

          <a href="#contact" className="start-btn">
            Get started
          </a>
        </div>

        <div className="hero-image">
          <img
            src={broImg} alt="Modern luxury real estate property"
          />
          <div className="hero-overlay-card">
            <strong>We Need</strong>
            <strong>Marketing</strong>
          </div>
        </div>
      </section>

      <section className="split-section container">
        <h2 className="section-title centered">
          Real Estate-Focused Digital Mastery
        </h2>

        <div className="split-grid">
          <div className="split-image">
            <img
              src={arrowImg}
              alt="Digital marketing strategy analytics"
            />
          </div>

          <div className="split-text">
            <h3>Unlock the Potential of Digital Real Estate Excellence</h3>
            <p>
              At Osumare, we understand that the real estate landscape demands a
              digital presence that aligns with the intricacies of property
              marketing. Our range of specialized services is meticulously
              designed to catapult your brand's success in the ever-evolving
              digital property market.
            </p>
            <a href="#contact" className="start-btn">
              Get started
            </a>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <h2 className="section-title centered">Our Service Offerings</h2>
          <p className="section-subtitle centered">
            Strategies that Drive Property Market Excellence
          </p>

          <div className="services-grid">
            {services.map((item) => (
              <div className="service-card" key={item.title}>
                <div className="icon-circle">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="center-btn-wrap">
            <a href="#contact" className="start-btn">
              Get started
            </a>
          </div>
        </div>
      </section>

      <section className="insights-section container">
        <h2 className="section-title centered">
          Navigating Real Estate's Digital Landscape
        </h2>
        <p className="section-subtitle centered">
          Insights for Real Estate Marketing Advantage
        </p>

        <div className="insights-grid">
          <div className="insights-list">
            {insights.map((item) => (
              <div className="insight-card" key={item.title}>
                <div className="icon-circle">{item.icon}</div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="insights-visual">
            <img
              src={naviImg}
              alt="Marketing expert analyzing insights"
            />
          </div>
        </div>
      </section>

      <section className="split-section container">
        <h2 className="section-title centered">
          Driving Property Inquiries to Conversions
        </h2>
        <p className="section-subtitle centered">
          Streamlined Strategies for Real Estate Success
        </p>

        <div className="split-grid">
          <div className="split-image">
            <img
              src={homeImg}
              alt="Optimized path to property purchase"
            />
          </div>

          <div className="split-text">
            <h3>Optimized Path to Property Purchase</h3>
            <p>
              In the dynamic realm of real estate, the journey from a property
              inquiry to a successful conversion demands a well-crafted
              approach. At Osumare, we specialize in guiding potential buyers
              through this journey seamlessly, maximizing
              inquiries-turned-conversions with expert strategies.
            </p>
            <a href="#contact" className="start-btn">
              Get started
            </a>
          </div>
        </div>
      </section>

      {/* Driving Property Inquiries to Conversions (4-Grid) */}
      <section className="features-section container">
        <h2 className="section-title centered">
          Driving Property Inquiries to Conversions
        </h2>

        <div className="two-col-grid">
          {inquiryFeatures.map((item) => (
            <div className="feature-box" key={item.title}>
              <div className="icon-circle large">
                <img src={item.icon} alt={item.title} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Expertise in Action */}
      <section className="features-section container">
        <h2 className="section-title centered">Our Expertise in Action</h2>

        <div className="two-col-grid">
          {expertiseFeatures.map((item) => (
            <div className="feature-box" key={item.title}>
              <div className="icon-circle large">
                <img src={item.icon} alt={item.title} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="peace-section">
        <div className="peace-content">
          <h2 className="section-title centered">Your Peace of Mind</h2>
          <p className="section-subtitle centered">
            Through our conversion-focused strategies, we ensure that property
            seekers are not just visitors, but engaged prospects ready to make
            their next move in the real estate market.
          </p>
          <a href="#contact" className="start-btn">
            Get started
          </a>
        </div>
      </section>

      <section className="testimonial-section container">
        <h2 className="section-title centered">What Our Pharma Partners Say</h2>
        <p className="section-subtitle centered">
          Driving Transformations, One Brand at a Time
        </p>

        <div className="testimonial-card">
          <div className="testimonial-media">
            <img src={VideoImg} alt="Tabish Khan testimonial" />
              <button className="play-btn" aria-label="Play testimonial video">
                ▶
              </button>
          </div>

          <div className="testimonial-body">
            <div className="testimonial-header">
              <div className="avatar-row">
                <img
                  src={VideoImg}
                  alt="Tabish Khan"
                />
                <strong>Tabish Khan</strong>
              </div>
              <span className="quote-mark">”</span>
            </div>

            <p>
              Osumare's expertise in pharma marketing is unparalleled. Their
              strategies helped us navigate complex regulations while driving
              remarkable growth.
            </p>
          </div>
        </div>

        <div className="carousel-controls">
          <button className="arrow-btn" aria-label="Previous testimonial">
            ←
          </button>
          <button className="arrow-btn" aria-label="Next testimonial">
            →
          </button>
        </div>
      </section>

      <section className="faq-section container">
        <h2 className="section-title centered">Frequently Asked Questions</h2>
        <p className="section-subtitle centered">
          Pinpoint your audience with precision, ensuring your marketing efforts
          reach those most likely to engage with your brand.
        </p>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index
            return (
              <div className="faq-item" key={faq.question}>
                <button
                  className={`faq-question ${isOpen ? 'active' : ''}`}
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                >
                  <span>{faq.question}</span>
                  <span>{isOpen ? '⌃' : '⌄'}</span>
                </button>
                {isOpen && <div className="faq-answer">{faq.answer}</div>}
              </div>
            )
          })}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container">
          <h2 className="section-title centered">
            Connect with Our Digital Marketing Experts
          </h2>
          <p className="section-subtitle centered">
            Reach Out for Tailored Strategies and Results-Driven Solutions.
            <br /> Let's Elevate Your Online Presence Together
          </p>

          <form className="contact-card" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-left">
                <label>
                  Name
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Phone
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your number"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={10}
                    pattern="[0-9]{10}"
                    title="Please enter a 10-digit phone number"
                    required
                  />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email "
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <div className="form-right">
                <label className="full-height">
                  Message
                  <textarea
                    name="message"
                    placeholder="Enter your Message."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>
            </div>

            <div className="center-btn-wrap">
              <button type="submit" className="start-btn submit-btn">
                Get started
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="footer-wrap container">
          <div className="footer-card">
            <div className="footer-brand">
              <div className="logo">
                <img src={osumareLogo} alt="Osumare Marketing Solutions" />
              </div>
              <p className="footer-desc">
                The best digital marketing agency in Pune with a proven track
                record of consistently delivering quality service.
              </p>

              <h4>Address</h4>
              <p>
                Survey No. 43, Pathare Thube Nagar, Nagar Road, Kharadi,
                Pune-14, Maharastra, India.
              </p>

              <h4>Contacts</h4>
              <p>✉ hello@osumare.in</p>
              <p>📞 +91 8459 8762 26</p>
            </div>

            <div className="footer-links">
              <h4>Menu</h4>
              <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Services</a></li>
                <li><a href="#">Work</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Career</a></li>
              </ul>
            </div>

            <div className="footer-social">
              <h4>Social</h4>
              <div className="social-icons">
                <a href="#" aria-label="X"><FaXTwitter size={16} /></a>
                <a href="#" aria-label="Facebook"><FaSquareFacebook size={16} /></a>
                <a href="#" aria-label="YouTube"><FaYoutube size={17} /></a>
                <a href="#" aria-label="Pinterest"><FaPinterest size={17} /></a>
                <a href="#" aria-label="WhatsApp"><FaWhatsapp size={17} /></a>
                <a href="#" aria-label="Instagram"><FaInstagram size={17} /></a>
              </div>
            </div>
          </div>

          <p className="copyright">© 2023 Osumare. All rights reserved.</p>
      </footer>
    </main>
  )
}

export default App