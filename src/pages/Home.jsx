import { Link } from "react-router-dom";
import heroBg from "../assets/img/lipa-dots.png";
import heroImg from "../assets/img/landing-page.png";
import depositImage from "../assets/img/deposit-model.png";
import loanImage from "../assets/img/loan-model.png";
import Featured from "../components/Featured";
import Faq from "../components/Faq";

export default function Home() {
  return (
    <>
    <section
      id="hero"
      className="relative bg-[#0c4b21] overflow-hidden h-[100vh] m:h-[80vh] lg:h-[70vh] w-full flex items-center"
    >
      {/* Background Dots */}
      <img
        src={heroBg}
        alt="Background Dots"
        className="absolute top-0 left-0 w-full h-full object-cover opacity-20"
      />

      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-16 max-w-[90%] mx-auto lg:max-w-[95%] px-4 lg:px-8 z-10">
        
        {/* Text Column */}
        <div className="lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 animate-fade-up">
            65 years of supporting the development of the community that it serves
          </h1>
          <hr className="border-t-2 border-white w-full max-w-[90%] md:max-w-[900px] mb-4 mx-auto lg:mx-0" />
          <p className="text-white text-lg md:text-xl animate-fade-up delay-100">
            Open an account, apply for a loan today
          </p>
        </div>

        {/* Image Column */}
        <div className="lg:w-5/12 animate-zoom-out flex-shrink-0 mb-6 lg:mb-0">
          <img
            src={heroImg}
            alt="Landing Illustration"
            className="w-full h-auto max-w-[400px] md:max-w-[500px] lg:max-w-full mx-auto"
          />
        </div>

      </div>
    </section>

      <Featured />
    
    <section
      id="loan-intro"
      className="relative flex items-center bg-white text-green-900 px-6 lg:px-20 pt-16 pb-0 overflow-hidden rounded-2xl"
      style={{
        backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.1) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      {/* Shadow Overlay */}
      <div className="absolute inset-0 bg-black/5 pointer-events-none"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-16">

        {/* Image Column */}
        <div className="relative lg:w-1/2 flex justify-center lg:justify-start animate-zoom-out">
          {/* Rounded Gray Shadow */}
          <div className="absolute -inset-4 bg-gray-400/30 rounded-3xl blur-3xl z-0"></div>

          <img
            src={loanImage}
            alt="Loan model"
            className="relative w-full max-w-[500px] h-[400px] md:h-[500px] lg:h-[600px] object-contain z-10"
          />
        </div>

        {/* Text Column */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 animate-fade-up">
            Facing a financial hurdle?
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl mb-8 animate-fade-up delay-100">
            Our diverse range of loan products can provide the necessary capital to seize opportunities,
            overcome challenges, and achieve your financial aspirations.
          </p>
          <Link
            to="/loans"
            className="inline-block bg-green-900 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:bg-green-800 transition-all animate-fade-up delay-200"
          >
            LEARN MORE
          </Link>
        </div>
      </div>
    </section>
      
    <section
      id="deposit-intro"
      className="relative flex items-center bg-green-900 text-white px-6 lg:px-20 pt-16 pb-0 overflow-hidden"
      style={{
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      {/* Shadow Overlay */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto flex flex-col-reverse lg:flex-row-reverse items-center gap-8 lg:gap-16">

        {/* Image Column */}
        <div className="lg:w-1/2 flex justify-center lg:justify-start animate-zoom-out">
          <img
            src={depositImage}
            alt="Deposit model"
            className="relative w-full max-w-[600px] h-[400px] md:h-[500px] lg:h-[600px] object-contain z-10"
          />
        </div>

        {/* Text Column */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 animate-fade-up">
            Looking for a reliable and rewarding way to save?
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl mb-8 animate-fade-up delay-100">
            Our deposit products offer a range of options to suit your financial goals.
          </p>
          <Link
            to="/deposits"
            className="inline-block bg-white text-green-900 font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:bg-gray-100 transition-all animate-fade-up delay-200"
          >
            LEARN MORE
          </Link>
        </div>
      </div>
    </section>

      <Faq />
    </>
  );
}
