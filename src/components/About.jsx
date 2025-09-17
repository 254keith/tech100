// (The full original code you provided — restored verbatim)
import React, { useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHandshake,
  faMedal,
  faRocket,
  faShieldAlt,
  faStar
} from '@fortawesome/free-solid-svg-icons';

const scrollLeft = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const scrollRight = keyframes`
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0); }
`;

const AboutContainer = styled.div`
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: #333;
  line-height: 1.6;
  overflow-x: hidden;
`;

// Header Section
const HeaderSection = styled.section`
  position: relative;
  height: 6vh;
  min-height: 400px;
  background: linear-gradient(135deg, rgba(20, 83, 45, 0.8), rgba(59, 130, 246, 0.8)), 
              url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80') center/cover;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
`;

const HeaderTitle = styled.h1`
  color: #fff;
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  margin-bottom: 1rem;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
`;

const Breadcrumb = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  margin: 0;
`;

// Introduction Section
const IntroSection = styled.section`
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 2rem 1rem;
  }
`;

const IntroContent = styled.div`
  h2 {
    font-size: clamp(1.8rem, 3vw, 2.5rem);
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 1.5rem;
    line-height: 1.3;
  }

  p {
    font-size: 1.1rem;
    color: #64748b;
    margin-bottom: 1rem;
    line-height: 1.8;
  }
`;

const IntroImages = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 12px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }
`;
export const VisionValuesWrapper = styled.section`
  position: relative;
  background: white;
`;

export const VisionMissionSection = styled.section`
  background: linear-gradient(to bottom, #ffffff 50%, #0056b3 50%);
  /* more bottom padding so there is room for the overlap */
  padding: 4rem 2rem 8rem;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 3; /* sit above the Values section */
`;

const VisionMissionContainer = styled.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  justify-content: center;
  position: relative;
  z-index: 4; /* higher than section background */
  margin-bottom: -80px; /* pulls cards down into the blue area - tweak value as needed */
`;
export const VisionMissionCard = styled.div`
  background: #ffffff;
  border-radius: 1rem;
  padding: 2rem;
  width: 100%;
  max-width: 450px;
  box-shadow: 0 10px 30px rgba(2,12,40,0.12);
  position: relative;
  overflow: visible; /* allow icon shadows/showing outside */
  transition: transform .18s ease;
  
  .icon {
    font-size: 2.2rem;
    margin-bottom: 1rem;
  }

  h3 {
    margin-bottom: 1rem;
    font-size: 1.6rem;
    font-weight: 700;
    color: #002d62;
  }

  p {
    font-size: 1rem;
    line-height: 1.6;
    color: #333;
  }

  @media (max-width: 768px) {
    margin-bottom: 0;
  }
`;
export const ValuesSection = styled.section`
  background: linear-gradient(135deg, rgba(20, 83, 45, 0.8), rgba(59, 130, 246, 0.8)), 
              url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2070&q=80') center/cover;
  padding: 10rem 2rem 6rem; /* extra top padding so cards overlap naturally */
  text-align: center;
  color: #fff;
`;
export const ValuesButton = styled.div`
  display: inline-block;
  background: linear-gradient(90deg,#6a11cb,#ff4081);
  color: #fff;
  font-weight: 700;
  padding: 0.6rem 1.4rem;
  border-radius: 999px;
  margin-bottom: 3rem;
  letter-spacing: 1px;
  font-size: 0.95rem;
  box-shadow: 0 8px 20px rgba(106,17,203,0.18);
  z-index: 3;
  position: relative;
`;
export const ValuesGrid = styled.div`
      display: flex;
      flex-wrap: wrap;
      gap: 1.25rem;
      justify-content: center;
      `;
export const ValueCard = styled.div`
  flex: 0 0 300px;
  width: 300px;
  scroll-snap-align: center;
  padding: 1.8rem;
  position: relative;
  overflow: visible;
  transition: transform 220ms ease, box-shadow 220ms ease;
  box-shadow: ${props =>
    props.primary
      ? '0 18px 40px rgba(33, 10, 80, 0.28)'
      : '0 8px 20px rgba(13, 30, 50, 0.08)'};
  transform-origin: center;
  ${props =>
    props.primary
      ? `
    background: linear-gradient(135deg, #7b1fa2 0%, #6a11cb 35%, #2575fc 100%);
    color: #fff;
  `
      : `
    background: #ffffff;
    color: #111827;
  `}

  &:hover {
    transform: translateY(-8px);
    box-shadow: ${props => (props.primary ? '0 26px 60px rgba(33,10,80,0.32)' : '0 14px 30px rgba(13,30,50,0.12)')};
  }

  /* floating circular icon badge */
  .icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 72px;
    height: 72px;
    border-radius: 50%;
    margin: 0 auto 1rem;
    position: relative;
    z-index: 2;
    /* primary icon badge uses a bright radial gradient */
    background: ${props =>
      props.primary
        ? 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.18), rgba(255,255,255,0.06)), linear-gradient(180deg,#ff7ab6,#6a11cb)'
        : 'linear-gradient(180deg,#eaf6fb,#ddf3fa)'};
    box-shadow: ${props =>
      props.primary ? '0 8px 20px rgba(106,17,203,0.22), inset 0 -6px 8px rgba(0,0,0,0.06)' : '0 6px 18px rgba(7,30,55,0.06), inset 0 -4px 6px rgba(0,0,0,0.02)'};

    svg {
      width: 34px;
      height: 34px;
      ${props => (props.primary ? 'color: #fff;' : 'color: #0070a8;')}
      filter: drop-shadow(0 4px 10px rgba(0,0,0,0.08));
    }
  }

  h4 {
    font-size: 1.05rem;
    font-weight: 700;
    margin-bottom: 0.55rem;
    color: inherit;
  }

  p {
    font-size: 0.95rem;
    line-height: 1.6;
    color: ${props => (props.primary ? 'rgba(255,255,255,0.9)' : '#6b7280')};
  }

  @media (max-width: 600px) {
    flex: 0 0 100%;
    width: 100%;
  }
`;
const InvestingSection = styled.section` 
  background: linear-gradient(135deg, #1e40af 0%, #8b5cf6 100%);
  padding: 4rem 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 2rem 1rem;
  }
`;
const InvestingImage = styled.div`
  img {
    width: 100%;
    height: 300px;
    object-fit: cover;
    border-radius: 16px;
    box-shadow: 0 8px 25px -5px rgba(0, 0, 0, 0.3);
  }
`;

const InvestingContent = styled.div`
  color: white;

  h2 {
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 700;
    margin-bottom: 1.5rem;
    line-height: 1.2;
  }

  p {
    font-size: 1.1rem;
    opacity: 0.9;
    margin-bottom: 1rem;
    line-height: 1.6;
  }
`;

// Testimonials Section
const TestimonialsSection = styled.section`
  background: linear-gradient(135deg, #0ea5e9 0%, #1e40af 100%);
  padding: 4rem 2rem;
  text-align: center;

  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

const TestimonialsButton = styled.button`
  background: #1e40af;
  color: white;
  border: 2px solid #1e40af;
  padding: 0.5rem 1.5rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.8rem;
  letter-spacing: 0.05em;
  margin-bottom: 2rem;
`;

const TestimonialsTitle = styled.h2`
  color: white;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  margin-bottom: 3rem;
`;

export const TestimonialsContainer = styled.div`
  position: relative;
  overflow: hidden;
  width: 100%;
`;

export const TestimonialsTrack = styled.div`
  display: flex;
  gap: 1.5rem;
  animation: ${props => props.direction === 'left' ? scrollLeft : scrollRight} ${props => props.duration}s linear infinite;
  width: calc(200% + 3rem);

  &:hover {
    animation-play-state: paused;
  }
`;

export const TestimonialCard = styled.div`
  flex: 0 0 320px;
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 16px;
  box-shadow: 0 8px 25px -5px rgba(0, 0, 0, 0.15);
  text-align: left;
  height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media (max-width: 768px) {
    flex: 0 0 300px;
    height: 380px;
    padding: 2rem 1.5rem;
  }
`;

export const Stars = styled.div`
  color: #8b5cf6;
  font-size: 1.2rem;
  margin-bottom: 1rem;
`;

export const TestimonialText = styled.p`
  color: #64748b;
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  flex-grow: 1;
`;

export const ClientInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: auto;

  img {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    border: 3px solid #8b5cf6;
    object-fit: cover;
  }

  div {
    h4 {
      font-weight: 700;
      color: #1e293b;
      margin: 0;
      font-size: 1rem;
      letter-spacing: 0.05em;
    }

    p {
      color: #64748b;
      margin: 0;
      font-size: 0.9rem;
    }
  }
`;
const values = [
  { icon: faShieldAlt, title: 'Integrity & Transparency', desc: 'We operate with honesty and openness in every partnership, ensuring clear reporting and accountability.' },
  { icon: faHandshake, title: 'Collaboration', desc: 'We believe in working closely with clients, partners and teams to create shared success.' },
  { icon: faMedal, title: 'Excellence', desc: 'We represent world-class platforms with professionalism, delivering campaigns and solutions that truly perform.' },
  { icon: faRocket, title: 'Innovation & Growth', desc: 'We bring the latest global adtech solutions to Sub-Saharan Africa, enabling sustainable growth and forward-thinking strategies.' },
  { icon: faStar, title: 'Trust & Reputation', desc: 'We are committed to building strong, long-term relationships based on reliability, credibility and measurable results.' }
];


const testimonials = [
  {
    name: 'ANNA GARRET',
    title: 'Developer',
    text: 'Tuck90 Africa transformed our digital strategy completely. Their innovative approach and dedicated support helped us achieve unprecedented growth.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    name: 'ABDUL SHUKUR',
    title: 'Senior Developer',
    text: 'Exceptional service and support. The team at Tuck90 Africa understands the African market like no other.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    name: 'GRACE NWOSU',
    title: 'Marketing Director',
    text: 'Reliable and innovative solutions that deliver real results. Highly recommend Tuck90 Africa for any digital transformation project.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    name: 'DAVID KIMANI',
    title: 'CEO',
    text: 'The partnership with Tuck90 Africa has been game-changing for our business. Their expertise in African markets is unmatched.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  }
];

export default function About() {
  const trackRef = useRef(null);
  const [direction, setDirection] = React.useState('left');
  const [duration, setDuration] = React.useState(30);

  useEffect(() => {
    const handleMouseEnter = () => {
      setDuration(60); // Slow down on hover
    };

    const handleMouseLeave = () => {
      setDuration(30); // Resume normal speed
    };

    const track = trackRef.current;
    if (track) {
      track.addEventListener('mouseenter', handleMouseEnter);
      track.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        track.removeEventListener('mouseenter', handleMouseEnter);
        track.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, []);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') setDirection('left');
      if (e.key === 'ArrowRight') setDirection('right');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setDirection]);
  

  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <AboutContainer>
      {/* Header Section */}
      <HeaderSection>
        <HeaderTitle>About Us</HeaderTitle>
        <Breadcrumb>Home / About Us</Breadcrumb>
      </HeaderSection>

      {/* Introduction Section */}
      <IntroSection>
        <IntroContent>
          <h2>At Tuck90 Africa, we connect forest, agreeze and build our world.</h2>
          <p>We believe that this will be reasonably exciting and inspiring.</p>
          <p>We are proud of the world's greatest success in creating a new world in the world.</p>
        </IntroContent>
        <IntroImages>
          <img src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="B2C Marketing" />
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Team Collaboration" />
        </IntroImages>
      </IntroSection>

{/* Vision + Mission + Values */}
<VisionValuesWrapper>
        <VisionMissionContainer>
          <VisionMissionCard>
            <div className="icon">💡</div>
            <h3>Our Vision</h3>
            <p>To be the most trusted partner in Africa for world-class advertising technology and measurable growth.</p>
          </VisionMissionCard>
          <VisionMissionCard>
            <div className="icon">🎯</div>
            <h3>Our Mission</h3>
            <p>To bring the best global adtech solutions and top publishers to Sub-Saharan Africa with integrity and transparency.</p>
          </VisionMissionCard>
        </VisionMissionContainer>

        <ValuesSection>
          <ValuesButton>OUR VALUES</ValuesButton>
          <ValuesGrid>
            {values.map((value) => (
              <ValueCard key={value.title}>
                <div className="icon">
                  <FontAwesomeIcon icon={value.icon} />
                </div>
                <h4>{value.title}</h4>
                <p>{value.desc}</p>
              </ValueCard>
            ))}
          </ValuesGrid>
        </ValuesSection>
      </VisionValuesWrapper>
      {/* Investing in People Section */}
      <InvestingSection>
        <InvestingImage>
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Team Meeting" />
        </InvestingImage>
        <InvestingContent>
          <h2>Including In People</h2>
          <p>At Tuck90 Africa, we believe that our people are our greatest asset. We are committed to fostering a supportive and inclusive environment where every team member can thrive and grow.</p>
          <p>We invest in continuous learning, professional development, and career advancement opportunities. Our diverse team brings together unique perspectives and experiences that drive innovation and excellence in everything we do.</p>
        </InvestingContent>
      </InvestingSection>

      {/* Testimonials Section */}
      <TestimonialsSection>
        <TestimonialsButton>TESTIMONIALS</TestimonialsButton>
        <TestimonialsTitle>Why Our Clients Choose Us</TestimonialsTitle>
        <TestimonialsContainer>
          <TestimonialsTrack ref={trackRef} direction={direction} duration={duration}>
            {duplicatedTestimonials.map((testimonial, index) => (
              <TestimonialCard key={`${testimonial.name}-${index}`}>
                <Stars>{'★'.repeat(testimonial.rating)}</Stars>
                <TestimonialText>"{testimonial.text}"</TestimonialText>
                <ClientInfo>
                  <img src={testimonial.avatar} alt={testimonial.name} />
                  <div>
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.title}</p>
                  </div>
                </ClientInfo>
              </TestimonialCard>
            ))}
          </TestimonialsTrack>
        </TestimonialsContainer>
      </TestimonialsSection>
    </AboutContainer>
  );
}
