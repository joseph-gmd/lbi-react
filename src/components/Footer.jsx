import React from "react";
import npcLogo from "../assets/img/npc-logo.png";
import pdicLogo from "../assets/img/pdic-logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faFacebookMessenger } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faArrowUp } from "@fortawesome/free-solid-svg-icons";
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init();

// src/components/Footer.jsx
export default function Footer() {

    const handleScrollTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

  return (
    <footer id="footer" className="bg-[#0c4b21] text-gray-300 pt-10">
      {/* Top Section */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 justify-between">
          {/* About */}
          <div className="space-y-3">
            <a href="index.php" className="flex items-center text-white text-xl font-bold">
              Lipa Bank Inc
            </a>
            <p>
              Lipa Bank Inc. (LBI) is regulated by the Bangko Sentral ng Pilipinas{" "}
              <a
                href="https://www.bsp.gov.ph"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                bsp.gov.ph
              </a>
              .
            </p>
            <p>Deposits are insured by PDIC up to ₱1,000,000 per depositor.</p>
            <p>For inquiries, visit your branch or contact us below:</p>
      <div className="flex space-x-4 mt-3 text-2xl">
        <a
          href="https://www.facebook.com/lipabank"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white"
        >
          <FontAwesomeIcon icon={faFacebook} />
        </a>
        <a
          href="https://www.messenger.com/t/507701535910310"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white"
        >
          <FontAwesomeIcon icon={faFacebookMessenger} />
        </a>
        <a
          href="mailto:mktg@lipabank.com?subject=MY%20LOAN%20INQUIRY"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white"
        >
          <FontAwesomeIcon icon={faEnvelope} />
        </a>
      </div>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Useful Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/about" className="hover:text-white">About Us</a></li>
              <li><a href="/terms" className="hover:text-white">Terms of Use</a></li>
              <li><a href="/privacy" className="hover:text-white">Privacy Notice</a></li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-white font-semibold mb-3">Our Services</h4>
            <ul className="space-y-2">
              <li><a href="/loans" className="hover:text-white">Loans</a></li>
              <li><a href="/deposits" className="hover:text-white">Deposits</a></li>
              <li><a href="/other-services" className="hover:text-white">Other Services</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3">Contact Us</h4>
            <p>65 T.M. Kalaw St., Lipa City, Batangas, 4217, Philippines</p>
            <p><strong>Phone:</strong> 0917 589 1094</p>
            <p><strong>Email:</strong> mktg@lipabank.com</p>
          </div>

          {/* Logos */}
          <div className="flex flex-col items-end space-y-3">
            <img
              src={npcLogo}
              alt="NPC Logo"
              className="h-36 object-contain"
              loading="lazy"
            />
            <img
              src={pdicLogo}
              alt="PDIC Logo"
              className="h-36 object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="container mx-auto px-4 text-center my-10 border-t pt-4">
        <p>
          &copy; <span>Copyright</span>{" "}
          <strong className="px-1">Lipa Bank Incorporated</strong> All Rights Reserved
        </p>
        <p>Developed by LBI IT Department <span>(JGD)</span></p>
      </div>

      {/* Scroll Top */}
      <button
        onClick={handleScrollTop}
        data-aos="zoom-in"
        data-aos-duration="600"
        data-aos-easing="ease-in-out"
        className="fixed bottom-5 right-5 bg-green-800 hover:bg-green-900 text-white p-3 rounded-full shadow-lg flex items-center justify-center"
      >
        <FontAwesomeIcon icon={faArrowUp} />
      </button>
    </footer>
  );
}
