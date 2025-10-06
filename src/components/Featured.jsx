import React, { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBuildingColumns, faNewspaper, faBriefcase, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Featured() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const services = [
    {
      icon: faBuildingColumns,
      title: "About Us",
      description:
        "Get to know more about Lipa Bank Inc, the country’s first private development bank and currently uplifting the economic situation of small and medium entrepreneurs.",
      link: "/about",
    },
    {
      icon: faNewspaper,
      title: "Advisories",
      description:
        "Stay updated with the latest announcements and important information from Lipa Bank Inc. LBI is committed to keeping you informed and providing you with the best possible service.",
      link: "/advisories",
    },
    {
      icon: faBriefcase,
      title: "Careers",
      description:
        "Grow your career with Lipa Bank Inc. LBI offers exciting opportunities for talented individuals to contribute to our mission of providing exceptional financial services.",
      link: "/careers",
    },
  ];

  return (
    <section id="featured" className="py-16 bg-gray-50 w-full">
      <div className="max-w-[90%] mx-auto lg:max-w-[95%] px-4 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <a
              key={index}
              href={service.link}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="bg-white p-6 rounded-xl shadow-md flex flex-col md:flex-row gap-4 items-start 
                         hover:shadow-2xl hover:scale-105 transition-transform transition-shadow duration-300 no-underline"
            >
              <div className="text-green-800 text-3xl flex-shrink-0">
                <FontAwesomeIcon icon={service.icon} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-black">{service.title}</h4>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="text-green-800 font-semibold flex items-center gap-1">
                  Learn More <FontAwesomeIcon icon={faArrowRight} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
