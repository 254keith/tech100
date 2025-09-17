// src/components/Nav.jsx
import React from "react";
import styled from "styled-components";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import LogoImg from "../assets/tech100.png"; 

const Navbar = styled.nav`
  width: 100%;
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;

  background: ${(props) => (props.$isHome ? "#fff" : "transparent")};
  background-image: ${(props) =>
    props.$isHome
      ? "none"
      : "linear-gradient(120deg, #0a2a63, #1a4d8f)"};
  background-size: 200% 200%;
  animation: ${(props) => (props.$isHome ? "fadeIn 0.6s ease-in-out" : "slideBg 1s ease-in-out")};
  transition: background 0.6s ease-in-out;

  @keyframes slideBg {
    from {
      background-position: 100% 0;
    }
    to {
      background-position: 0 0;
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0.4;
    }
    to {
      opacity: 1;
    }
  }
`;

const AddressStrip = styled.div`
  width: 100%;
  padding: 0.5rem;
  background: linear-gradient(90deg, #0a2a63, #1a4d8f);
  color: #fff;
  font-size: 0.9rem;
  text-align: center;
  font-weight: 500;
`;

// 🔹 TopBar (logo + nav links)
const TopBar = styled.div`
  width: 100%;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

// 🔹 Logo
const Logo = styled.img`
  height: 50px;
`;

// 🔹 Nav links
const NavLinks = styled.ul`
  list-style: none;
  display: flex;
  gap: 2rem;
  align-items: center;
  margin-right: 35px;
`;

const NavLink = styled(Link)`
  font-weight: 500;
  text-decoration: none;
  font-size: 1.4rem;
  color: ${(props) => (props.$isHome ? "#0a2a63" : "#fff")};
  transition: color 0.3s ease;

  &.active {
    color: #c71585;
    font-weight: 600;
  }

  &:hover {
    color: ${(props) => (props.$isHome ? "#ff00cc" : "#00ffee")};
  }
`;

// 🔹 CTA Button
const CTAButton = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 1.2rem;
  border-radius: 50px;
  font-weight: bold;
  text-decoration: none;

  background: ${(props) =>
    props.$isHome
      ? "linear-gradient(135deg, #ff00cc, #3333ff)"
      : "#fff"};
  color: ${(props) => (props.$isHome ? "#fff" : "#0a2a63")};
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.2);
  }
`;

const Nav = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <Navbar $isHome={isHome}>
      {/* Show address strip only on Home */}
      {isHome && (
        <AddressStrip>
          Eden Square Complex, Chiromo Road, Westlands – 7th Floor, Block 1
        </AddressStrip>
      )}

      <TopBar>
        {/* Logo */}
        <Logo src={LogoImg} alt="Tech100 Logo" />

        {/* Nav Links */}
        <NavLinks>
          <NavLink to="/" $isHome={isHome} className={isHome ? "active" : ""}>
            Home
          </NavLink>
          <NavLink to="/about" $isHome={isHome}>
            About Us
          </NavLink>
          <NavLink to="/services" $isHome={isHome}>
            Services
          </NavLink>
          <NavLink to="/blog" $isHome={isHome}>
            Blog
          </NavLink>
          <NavLink to="/contact" $isHome={isHome}>
            Contact
          </NavLink>

          {/* CTA Button */}
          <CTAButton to="/get-started" $isHome={isHome}>
            Get Started <ArrowUpRight size={18} />
          </CTAButton>
        </NavLinks>
      </TopBar>
    </Navbar>
  );
};

export default Nav;
