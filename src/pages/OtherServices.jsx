import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  faCheck,
  faArrowRight,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faFacebookMessenger,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

import PageTitle from "../components/PageTitle";

import cebuana from "../assets/img/cebuana.png";

export default function OtherServices() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <main className="about-page">
      {/* Page Title */}
      <PageTitle 
        title="Other Services"
        subtitle="Beyond savings and loans, Lipa Bank Inc. also offers a wide range of services to simplify your life."
        currentPage="Other Services" 
      />

      {/* Other Services Section */}
      <section className="py-16 bg-gray-100">
        {/* Service Cards */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
          {/* Payment Services */}
          <div
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
            data-aos="zoom-in"
            data-aos-delay="100"
          >
            <h2 className="text-xl text-green-900 font-bold mb-2">
              <a href="other-payment.php" className="stretched-link">
                Payment Services
              </a>
            </h2>
            <span className="text-gray-500 italic">Pay your dues with us</span>
            <ul className="mt-4 space-y-2 text-gray-700">
              {[
                "BATELEC Payment",
                "Electricity and Water Bills",
                "Internet Service Fees",
                "Credit Card Payments",
                "EasyTrip/AutoSweep RFID Reloading",
                "E-Wallet Cash In (GCash/Maya/etc.)",
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <FontAwesomeIcon
                    icon={faCheck}
                    className="text-green-800 min-w-[16px]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/other-payment"
              className="flex items-center gap-2 mt-4 text-green-900 font-medium hover:underline"
            >
              <span>Learn More</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>

          {/* Remittances */}
          <div
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            <h2 className="text-xl text-green-900 font-bold mb-2">Remittances</h2>
            <p className="text-sm">
              Claim your Cebuana remittances with us! <br />
              Just present a valid ID as well as your Cebuana control number.
            </p>
            <p className="text-xs italic mt-4 flex items-center gap-2">
              LBI is a remittance partner of{" "}
              <img
                src={cebuana}
                alt="Cebuana"
                className="h-5 inline-block"
              />
            </p>

            <div className="mt-8">
              <h2 className="text-xl text-green-900 font-bold mb-2">ATM Withdrawal</h2>
              <p className="text-sm">
                <b className="text-base">Over the Counter Withdrawal</b> is
                available at all Lipa Bank Inc. branches{" "}
                <b className="text-base">during Banking Hours only</b>.
              </p>
              <p className="text-xs italic mt-2">Service fee applies</p>
            </div>
          </div>

          {/* Transfer of Title */}
          <div
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
            data-aos="zoom-in"
            data-aos-delay="300"
          >
            <h2 className="text-xl text-green-900 font-bold mb-2">Transfer of Title</h2>
            <p className="text-gray-600 text-sm">
              Navigating the complexities of estate settlement can be
              overwhelming. Let Lipa Bank Inc. guide you through the process of
              estate settlement. We offer assistance to loan clients to ensure a
              smooth and efficient transfer of assets, minimizing stress and
              potential delays.
            </p>
            <p className="mt-4 text-gray-700 text-sm">Connect with us via:</p>
            <div className="mt-2 space-y-2">
              <a
                href="https://www.facebook.com/lipabank"
                target="_blank"
                className="flex items-center gap-2 text-gray-800 hover:text-green-800"
              >
                <FontAwesomeIcon icon={faFacebook} />
                <u>Facebook</u>
              </a>
              <a
                href="https://www.messenger.com/t/507701535910310"
                target="_blank"
                className="flex items-center gap-2 text-gray-800 hover:text-green-800"
              >
                <FontAwesomeIcon icon={faFacebookMessenger} />
                <u>Messenger</u>
              </a>
              <a
                href="https://mail.google.com/mail/u/0/?to=mktg@lipabank.com&su=MY%20LOAN%20INQUIRY&fs=1&tf=cm"
                target="_blank"
                className="flex items-center gap-2 text-gray-800 hover:text-green-800"
              >
                <FontAwesomeIcon icon={faEnvelope} />
                <u>Email</u>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
