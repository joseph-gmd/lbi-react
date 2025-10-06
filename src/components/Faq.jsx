import React, { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuestionCircle } from "@fortawesome/free-solid-svg-icons";

const faqData = [
  {
    question: "What are Lipa Bank Incorporated's banking hours?",
    answer: (
      <>
        LBI is open from Monday to Friday, 9:00 am to 4:00 pm. (Please follow our{" "}
        <a
          href="https://www.facebook.com/lipabank"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-green-900"
        >
          Facebook
        </a>{" "}
        page for advisories)
      </>
    ),
  },
  {
    question: "What is the minimum initial deposit to open a deposit account?",
    answer: "For as low as ₱1,000.00, you can open a deposit account with Lipa Bank Inc.",
  },
  {
    question: "What types of loans does the bank offer?",
    answer: (
      <>
        Lipa Bank Inc offers a diverse range of loan products to provide you the necessary capital to seize
        opportunities, overcome challenges, and achieve your financial aspirations. Click{" "}
        <a href="/loans" className="underline text-green-900">
          here
        </a>{" "}
        to view offered loan products.
      </>
    ),
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);
  const refs = useRef([]);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    refs.current.forEach((el, idx) => {
      if (!el) return;
      if (openIndex === idx) {
        el.style.maxHeight = el.scrollHeight + "px";
      } else {
        el.style.maxHeight = "0px";
      }
    });
  }, [openIndex]);

  return (
    <section id="faq" className="faq section bg-white text-green-900 px-6 lg:px-20 py-16">
      {/* Section Title */}
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2">Frequently Asked Questions</h2>
      </div>

      <div className="max-w-4xl mx-auto">
        {faqData.map((item, index) => (
          <div key={index} className="mb-4 border-b border-gray-200">
            <button
              onClick={() => toggleFaq(index)}
              className="flex justify-between items-center w-full text-left py-4 focus:outline-none gap-3"
            >
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faQuestionCircle} className="text-green-900 w-5 h-5" />
                <h3 className="text-xl font-semibold">{item.question}</h3>
              </div>
              <span
                className={`text-xl transform transition-transform duration-300 ${
                  openIndex === index ? "rotate-90" : ""
                }`}
              >
                &rsaquo;
              </span>
            </button>
            <div
              ref={(el) => (refs.current[index] = el)}
              className="overflow-hidden transition-all duration-500 text-black"
              style={{ maxHeight: "0px" }}
            >
              <div className="py-2">{item.answer}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
