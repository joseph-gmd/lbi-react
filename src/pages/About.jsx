import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFeatherPointed, faLightbulb } from "@fortawesome/free-solid-svg-icons";
import oldLbiImg from "../assets/img/old-lbi.png";
import professionalismImg from "../assets/img/Core Values/Professionalism.png";
import integrityImg from "../assets/img/Core Values/Integrity.png";
import honestyImg from "../assets/img/Core Values/Honesty.png";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import CountUp from "react-countup";
import PageTitle from "../components/PageTitle";
import Faq from "../components/Faq";

export default function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <main className="about-page">
      {/* Page Title */}
      <PageTitle
        title="About"
        subtitle="Get to know more about the country’s first private development bank"
        currentPage="About"
      />

      {/* About Section */}
      <section className="px-6 lg:px-20 py-16">
        <div className="container mx-auto grid lg:grid-cols-2 gap-8 items-center">
          <div data-aos="fade-up" data-aos-delay="100">
            <h3 className="text-2xl font-bold mb-4 text-[#0c4b21]">Our Humble Beginning</h3>
            <p className="mb-6 text-gray-800">
              Lipa Bank, Inc., a prominent rural bank in Lipa City, Philippines, traces its roots to the Olaguivel and
              Morada clans. Established in 1959 as the Lipa City Development Bank, it was one of the country's first
              private development banks. The bank initially focused on developmental and long-term loans, contributing
              to the growth of local industries like garments, agriculture, and real estate. While the Asian financial
              crisis of 1998 impacted its expansion plans, the bank adapted by converting to a rural bank in 2004 to
              better serve small and medium-sized enterprises.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4" data-aos="fade-right">
                <FontAwesomeIcon icon={faFeatherPointed} className="text-green-800 text-4xl mt-1" />
                <div>
                  <h5 className="font-bold text-[#0c4b21]">MISSION</h5>
                  <p className="text-gray-800">
                    To provide our clients in the community with satisfaction on our banking services by utilizing
                    current technologies and consistent high quality and relevant financial services; To lead its
                    personnel to act with professionalism, integrity and honesty and; To be profitable and responsible
                    banking institution supporting the development of the community that it serves
                  </p>
                </div>
              </li>
              <li className="flex items-start space-x-4" data-aos="fade-right" data-aos-delay="200">
                <FontAwesomeIcon icon={faLightbulb} className="text-green-800 text-4xl mt-1" />
                <div>
                  <h5 className="font-bold text-[#0c4b21]">VISION</h5>
                  <p className="text-gray-800">
                    To be the top choice of the community in providing financial products and service for inclusive
                    economic growth
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div data-aos="fade-up" data-aos-delay="200">
            <img src={oldLbiImg} alt="Old LBI" className="rounded-lg shadow-md" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-100 px-6 lg:px-20 py-16">
      <div className="container mx-auto grid md:grid-cols-2 gap-8 text-center">
        <div
          className="bg-white shadow rounded-lg p-6"
          data-aos="zoom-in"
          data-aos-delay="100"
        >
          <span className="block text-4xl font-bold text-[#0c4b21]">
            <CountUp end={65} duration={3} enableScrollSpy />
          </span>
          <p className="mt-2">Years of Service</p>
        </div>

        <div
          className="bg-white shadow rounded-lg p-6"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <span className="block text-4xl font-bold text-[#0c4b21]">
            <CountUp end={6} duration={3} enableScrollSpy />
          </span>
          <p className="mt-2">Branches</p>
        </div>
      </div>
    </section>

      {/* Team Section */}
      <section className="px-6 lg:px-20 py-16">
        <div className="container mx-auto text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl font-bold text-[#0c4b21]">Our Core Values</h2>
          <p className="mt-2">The guiding principles that shape the Bank's culture and operations</p>
        </div>

        <div className="container mx-auto grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {/* Card */}
          <div className="group [perspective:1000px]">
            <div className="relative h-[400px] w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
              
              {/* Front Side */}
              <div className="absolute inset-0 bg-white shadow-lg rounded-lg overflow-hidden flex flex-col items-center justify-center p-4 [backface-visibility:hidden]">
                <img src={professionalismImg} alt="Professionalism" className="h-48 object-cover mb-4" />
                <h4 className="text-xl font-bold text-[#0c4b21]">PROFESSIONALISM</h4>
              </div>
              
              {/* Back Side */}
              <div className="absolute inset-0 bg-white shadow-lg rounded-lg overflow-hidden flex flex-col items-center justify-center p-6 text-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
                <h4 className="text-xl font-bold text-[#0c4b21]">PROFESSIONALISM</h4>
                <span className="text-sm text-gray-900 italic">The key to quality and efficiency.</span>
                <p className="mt-2 text-gray-700 italic">The competence or skill expected of a professional.</p>
              </div>
            </div>
          </div>

          {/* Repeat for Integrity */}
          <div className="group [perspective:1000px]">
            <div className="relative h-[400px] w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
              <div className="absolute inset-0 bg-white shadow-lg rounded-lg overflow-hidden flex flex-col items-center justify-center p-4 [backface-visibility:hidden]">
                <img src={integrityImg} alt="Integrity" className="h-48 object-cover mb-4" />
                <h4 className="text-xl font-bold text-[#0c4b21]">INTEGRITY</h4>
              </div>
              <div className="absolute inset-0 bg-white shadow-lg rounded-lg overflow-hidden flex flex-col items-center justify-center p-6 text-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
                <h4 className="text-xl font-bold text-[#0c4b21]">INTEGRITY</h4>
                <p className="mt-2 text-gray-700 italic">
                  Firm adherence to a code of especially moral or artistic values: incorruptibility.
                  <br />
                  An unimpaired condition: soundness.
                  <br />
                  The quality or state of being complete or undivided: completeness.
                </p>
              </div>
            </div>
          </div>

          {/* Repeat for Honesty */}
          <div className="group [perspective:1000px]">
            <div className="relative h-[400px] w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
              <div className="absolute inset-0 bg-white shadow-lg rounded-lg overflow-hidden flex flex-col items-center justify-center p-4 [backface-visibility:hidden]">
                <img src={honestyImg} alt="Honesty" className="h-48 object-cover mb-4" />
                <h4 className="text-xl font-bold text-[#0c4b21]">HONESTY</h4>
              </div>
              <div className="absolute inset-0 bg-white shadow-lg rounded-lg overflow-hidden flex flex-col items-center justify-center p-6 text-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
                <h4 className="text-xl font-bold text-[#0c4b21]">HONESTY</h4>
                <span className="mt-2 text-gray-900 italic">Adherence to the facts</span>
                <p className="mt-2 text-gray-700 italic">Fairness and straightforwardness of conduct.</p>
              </div>
            </div>
          </div>
        </div>

      </section>

      <Faq />
    </main>
  );
}
