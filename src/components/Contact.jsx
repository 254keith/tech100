// ContactUs.jsx
import React from "react";
import styled from "styled-components";
import { MdPhoneInTalk } from "react-icons/md";
import { FaEnvelope, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa"; // Added FaArrowRight

const PageWrapper = styled.div`
  font-family: "Arial", sans-serif;
  color: #333;
  padding-top: 100px;
`;

const HeroSection = styled.div`
  background: url("https://c.animaapp.com/mffqcrinpIvPtC/img/image-22.png")
    no-repeat center center/cover;
  padding: 120px 20px 60px;
  text-align: left;
  color: white;

  @media (max-width: 768px) {
    padding: 140px 15px 40px;
  }
`;

const HeroTitle = styled.h1`
  font-size: 36px;
  font-weight: bold;
  margin: 0;
`;

const Breadcrumb = styled.p`
  margin: 10px 0 0;
  font-size: 14px;
  color: #e6e6e6;
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  padding: 40px 20px;
  justify-content: space-between;

  @media (max-width: 992px) {
    flex-direction: column;
  }
`;

const FormWrapper = styled.div`
  background: #f2f6f9;
  padding: 30px;
  border-radius: 10px;
  flex: 1;
  min-width: 320px;
`;

const FormTitle = styled.h2`
  color: #7a00ff;
  font-size: 24px;
  margin-bottom: 10px;
  font-weight: bold;
`;

const FormDescription = styled.p`
  font-size: 16px;
  margin-bottom: 25px;
  color: #555;
  line-height: 1.5;
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  input,
  textarea {
    width: 100%;
    padding: 15px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 16px;
    box-sizing: border-box;
  }

  textarea {
    grid-column: span 2;
    min-height: 120px;
    resize: vertical;
  }

 button {
  grid-column: span 2;
  background: linear-gradient(90deg, #0052a3, #4b0082);
  color: white;
  padding: 16px;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  font-weight: bold;
  font-size: 18px;
  transition: 0.3s;
  margin-top: 10px;
  justify-self: end;
  width: 200px;
  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
  }
  }
`;



const InfoSection = styled.div`
  flex: 1;
  min-width: 320px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const InfoHeader = styled.div`
  margin-bottom: 20px;
`;

const InfoTitle = styled.h2`
  color: #333;
  font-size: 24px;
  margin-bottom: 15px;
  font-weight: bold;
`;

const InfoDescription = styled.p`
  font-size: 16px;
  color: #555;
  line-height: 1.5;
`;

const InfoCard = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  background: #f2f6f9;
  padding: 20px;
  border-radius: 10px;
`;

const InfoIcon = styled.div`
  font-size: 26px;
  background: white;
  padding: 12px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  color: #7a00ff;
`;

const InfoText = styled.div`
  display: flex;
  flex-direction: column;

  span {
    font-size: 14px;
    color: #7a00ff;
    font-weight: 600;
    margin-bottom: 5px;
  }

  p {
    margin: 0;
    font-size: 16px;
    font-weight: 500;
    color: #333;
  }
`;

const MapWrapper = styled.div`
  margin: 40px 20px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);

  iframe {
    width: 100%;
    height: 450px;
    border: 0;
  }
`;

const SubscriptionSection = styled.div`
  padding: 60px 20px;
  background:
    /* 1. Purple-to-blue gradient overlay */
    linear-gradient(180deg, rgba(75, 0, 130, 0.7), rgba(0, 82, 163, 0.7)),
    /* 2. Portrait image on the right */
    url("https://c.animaapp.com/mffqcrinpIvPtC/img/portrait-young-african-american-man-with-vr-glasses-1.png") no-repeat right center/contain,
    /* 3. Main tech background image */
    url("https://c.animaapp.com/mffqcrinpIvPtC/img/image-8.png") no-repeat center center/cover;
  text-align: start;
  color: white;
  border-radius: 30px;
  width: 85%;
  margin: 0 auto;
`;

const SubscriptionContent = styled.div`
  width: 100%;
  max-width: 600px;
  text-align: start;
`;

const SubscriptionTitle = styled.h2`
  font-size: 40px;
  font-weight: bold;
  @media (max-width: 768px) {
    font-size: 25px;
  }
`;

const SubscriptionForm = styled.form`
  display: flex;
  justify-content: start;
  align-items: center;
  margin-top: 20px;
  position: relative;
  width: 100%;
  max-width: 450px;
`;

const EmailInput = styled.input`
  width: 100%;
  padding: 15px 130px 15px 20px;
  border: none;
  border-radius: 50px;
  font-size: 16px;
  box-sizing: border-box;

  &:focus {
    outline: none;
  }
`;

const SubscribeButton = styled.button`
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  background: linear-gradient(90deg, #7a00ff, #0052a3);
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 50px;
  font-weight: bold;
  cursor: pointer;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: 0.3s;
  
  &:hover {
    opacity: 0.9;
    transform: translateY(-50%) scale(1.02);
  }
`;

const ContactUs = () => {
  return (
    <PageWrapper>
      {/* Hero Section */}
      <HeroSection>
        <HeroTitle>Contact Us</HeroTitle>
        <Breadcrumb>Home > Contact Us</Breadcrumb>
      </HeroSection>

      {/* Content Section */}
      <ContentWrapper>
        {/* Form Section */}
        <FormWrapper>
          <FormTitle>Send us a Message</FormTitle>
          <FormDescription>
            Have questions or need assistance? We're here to help! Whether
            you're exploring solutions, looking for a consultation, or need.
          </FormDescription>

          <Form>
            <input type="text" placeholder="First Name*" required />
            <input type="text" placeholder="Last Name*" required />
            <input type="email" placeholder="Email Address*" required />
            <input type="tel" placeholder="Phone (Optional)" />
            <input type="text" placeholder="Subject*" required />
            <textarea placeholder="How can we help you?*" required></textarea>
            <button type="submit">Send Message</button>
          </Form>
        </FormWrapper>

        {/* Info Section */}
        <InfoSection>
          <InfoHeader>
            <InfoTitle>Your Success Starts with a Conversation</InfoTitle>
            <InfoDescription>
              At Tech100 we believe that informed clients make better financial decisions. 
              As part of our service, we'll provide educational resources and workshops to help.
            </InfoDescription>
          </InfoHeader>

          <InfoCard>
          <InfoIcon>
            <MdPhoneInTalk />
          </InfoIcon>
            <InfoText>
              <span>Give us a Call</span>
              <p>+254 703 041 000</p>
            </InfoText>
          </InfoCard>

          <InfoCard>
            <InfoIcon>
              <FaEnvelope />
            </InfoIcon>
            <InfoText>
              <span>Send an Email</span>
              <p>info@tech100.africa</p>
            </InfoText>
          </InfoCard>

          <InfoCard>
            <InfoIcon>
              <FaMapMarkerAlt />
            </InfoIcon>
            <InfoText>
              <span>Contact us</span>
              <p>Eden Square Complex, 7th Floor</p>
            </InfoText>
          </InfoCard>
        </InfoSection>
      </ContentWrapper>

      {/* Map Section */}
      <MapWrapper>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5147.058834109058!2d36.803777675997665!3d-1.2683632356089263!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f17392affffff%3A0x7539f7ef4a4d539b!2sEden%20Square%20Complex%2C%207th%20Floor%20Chiromo%20Rd%2C%20Nairobi!5e1!3m2!1sen!2ske!4v1757939011831!5m2!1sen!2ske"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Eden Square Map"
        ></iframe>
      </MapWrapper>

      {/* Subscription Section */}
      <SubscriptionSection>
        <SubscriptionContent>
          <SubscriptionTitle>Transform Your Business <br /> Contact us Today</SubscriptionTitle>
          <SubscriptionForm>
            <EmailInput
              type="email"
              placeholder="Email Address"
              required
            />
            <SubscribeButton type="submit">
              SUBSCRIBE
              <FaArrowRight />
            </SubscribeButton>
          </SubscriptionForm>
        </SubscriptionContent>
      </SubscriptionSection>
    </PageWrapper>
  );
};

export default ContactUs;