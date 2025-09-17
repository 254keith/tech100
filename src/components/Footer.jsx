import React from "react";
import styled from "styled-components";
import LogoImg from "../assets/tech100.png";
import {
    Facebook,
    Instagram,
    Twitter,
    BadgeDollarSign,
    Mail,
    Phone,
    MapPin,
    MoveRight,
} from "lucide-react";

const FooterWrap = styled.footer`
    width: 100%;
    background: #f5f7fb;
    border-top: 1px solid rgba(10, 42, 99, 0.06);
    color: #0a2a63;
`;

const FooterSection = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    padding: 56px 24px 40px 24px;
    display: grid;
    grid-template-columns: 1.4fr 1fr 1fr 1.4fr;
    gap: 40px;

    @media (max-width: 960px) {
        grid-template-columns: 1fr 1fr;
    }
    @media (max-width: 640px) {
        grid-template-columns: 1fr;
        padding: 40px 20px 28px 20px;
    }
`;

const Brand = styled.div``;

const Logo = styled.img`
    height: 64px;
    width: auto;
    object-fit: contain;
    margin-bottom: 16px;
`;

const BrandText = styled.p`
    line-height: 1.7;
    color: #516277;
`;

const SocialRow = styled.div`
    display: flex;
    gap: 14px;
    margin-top: 18px;
`;

const SocialIcon = styled.a`
    width: 36px;
    height: 36px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: #0a2a63;
    color: #fff;
    text-decoration: none;
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(10, 42, 99, 0.25);
    }
`;

const Col = styled.div``;

const Title = styled.h4`
    font-size: 18px;
    margin: 10px 0 18px 0;
`;

const LinkList = styled.ul`
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 12px;
`;

const FooterLink = styled.a`
    color: #516277;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: color 0.2s ease;

    &:hover {
        color: #0a2a63;
    }
`;

const ContactItem = styled.div`
    display: grid;
    grid-template-columns: 28px 1fr;
    align-items: flex-start;
    gap: 10px;
    color: #516277;
    margin-bottom: 12px;
`;

const BottomBar = styled.div`
    width: 100%;
    background: #3a006a;
    color: #fff;
`;


const BottomInner = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    padding: 18px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;

    @media (max-width: 780px) {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
    }
`;

const LegalLinks = styled.div`
    display: flex;
    gap: 20px;

    a {
        color: #fff;
        text-decoration: none;
        opacity: 0.9;
    }
`;

const Footer = () => {
    return (
        <FooterWrap>
            <FooterSection>
                <Brand>
                    <Logo src={LogoImg} alt="Tech100" />
                    <BrandText>
                        We’d love to hear from you. Whether you’re a brand, agency, or publisher
                        looking to explore global advertising platforms, or you’re interested in our
                        marketing training programmes, our team is here to help.
                    </BrandText>
                    <SocialRow>
                        <SocialIcon href="#" aria-label="Facebook">
                            <Facebook size={16} />
                        </SocialIcon>
                        <SocialIcon href="#" aria-label="Instagram">
                            <Instagram size={16} />
                        </SocialIcon>
                        <SocialIcon href="#" aria-label="Twitter/X">
                            <Twitter size={16} />
                        </SocialIcon>
                        <SocialIcon href="#" aria-label="TikTok">
                            <BadgeDollarSign size={16} />
                        </SocialIcon>
                    </SocialRow>
                </Brand>

                <Col>
                    <Title>Quick Links</Title>
                    <LinkList>
                        <li>
                            <FooterLink href="#">
                                <MoveRight size={16} /> About Us
                            </FooterLink>
                        </li>
                        <li>
                            <FooterLink href="#">
                                <MoveRight size={16} /> Our Service
                            </FooterLink>
                        </li>
                        <li>
                            <FooterLink href="#">
                                <MoveRight size={16} /> Blog
                            </FooterLink>
                        </li>
                        <li>
                            <FooterLink href="#">
                                <MoveRight size={16} /> Testimonial
                            </FooterLink>
                        </li>
                    </LinkList>
                </Col>

                <Col>
                    <Title>Our Service</Title>
                    <LinkList>
                        <li><FooterLink href="#">Programmatic Advertising</FooterLink></li>
                        <li><FooterLink href="#">Mobile Growth</FooterLink></li>
                        <li><FooterLink href="#">In-Game Advertising</FooterLink></li>
                        <li><FooterLink href="#">Commerce Media</FooterLink></li>
                        <li><FooterLink href="#">Marketing &amp; Competence Training</FooterLink></li>
                    </LinkList>
                </Col>

                <Col>
                    <Title>Contact Us</Title>
                    <ContactItem>
                        <MapPin size={18} color="#0a2a63" />
                        <div>
                            Eden Square Complex,<br />
                            Chiromo Road, Westlands 7th Flr,<br />
                            Block 1, Nairobi, Kenya
                        </div>
                    </ContactItem>
                    <ContactItem>
                        <Mail size={18} color="#0a2a63" />
                        <div>Info@Tech100.Africa</div>
                    </ContactItem>
                    <ContactItem>
                        <Phone size={18} color="#0a2a63" />
                        <div>+254 703 041 000</div>
                    </ContactItem>
                    {/* WhatsApp Icon/Widget intentionally left as-is elsewhere */}
                </Col>
            </FooterSection>

            <BottomBar>
                <BottomInner>
                    <div>
                        Copyright ©2025 Tech100. All Rights Reserved
                    </div>
                  
                    <LegalLinks>
                        <a href="/terms">Terms &amp; Conditions</a>
                        <a href="/privacy">Privacy Policy</a>
                    </LegalLinks>
                </BottomInner>
            </BottomBar>
        </FooterWrap>
    );
};

export default Footer;