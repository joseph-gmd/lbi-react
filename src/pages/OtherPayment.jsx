import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import PageTitle from "../components/PageTitle";
import ecpayServices from "../data/ecpay";

import ecPay from "../assets/img/ecpay.png";

export default function OtherPayment() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <main className="other-payment-page">
      <PageTitle 
        title="Other Payments" 
        subtitle={
            <span className="flex justify-center items-center">
            powered by&nbsp; <img src={ecPay} alt="ECPay" className="h-6 inline" />
            </span>
        }
        currentPage="Other Payments" 
      />

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ecpayServices.map((service, idx) => (
              <div
                key={idx}
                className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition"
                data-aos="zoom-in"
                data-aos-delay={service.delay}
              >
                <h2 className="text-xl font-semibold mb-4 text-gray-800">{service.title}</h2>
                <ul className="space-y-3">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-10 h-10 object-contain"
                      />
                      <span className="text-gray-700 text-sm">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
