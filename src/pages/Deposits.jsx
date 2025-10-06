import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import PageTitle from "../components/PageTitle";
import depositProducts from "../data/depositProducts";

export default function Deposits() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
    AOS.refresh();
  }, []);

  return (
    <main>
      <PageTitle
        title="Deposits"
        subtitle={
          <>
            Looking for a reliable and rewarding way to save? Our deposit products offer a range of options to suit your financial goals.
            <br />
            Whether you're saving for a short-term goal or long-term aspirations, LBI has the perfect solution for you.
          </>
        }
        currentPage="Deposits"
      />

      <div className="container mx-auto px-4 py-10">
        <div 
          className="flex items-center justify-center"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h1 className="text-lg md:text-xl italic text-center mb-6 max-w-4xl">
            Any person may open and maintain a deposit account with the Bank,
            subject to the policies and procedures governing new accounts.
          </h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {depositProducts.map(
            ({ img, title, description, link, delay }, index) => (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={delay}
                className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col"
              >
                <div className="w-full flex justify-center items-center">
                  <img
                    src={img}
                    alt={title + ' product image'}
                    className="h-48 w-auto object-contain"
                  />
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold mb-3 uppercase">{title}</h3>
                  <p className="text-gray-600 mb-4 flex-grow">{description}</p>

                  <Link
                    to={`/${link}`}
                    className="inline-flex items-center text-green-800 font-medium hover:underline mt-auto"
                  >
                    Learn More <i className="bi bi-arrow-right ml-2"></i>
                  </Link>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </main>
  );
}
