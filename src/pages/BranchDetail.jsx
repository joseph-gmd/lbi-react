import { useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faLocationDot, faPhone, faEnvelope, faIdCard} from "@fortawesome/free-solid-svg-icons";

import PageTitle from "../components/PageTitle";
import branchData from "../data/branchData";

export default function BranchDetail() {
  const { branchId } = useParams();
  const branch = branchData[branchId];

  if (!branch) {
    return (
      <section className="py-16 text-center">
        <h2 className="text-2xl font-bold text-red-600">Branch not found</h2>
      </section>
    );
  }

  return (
      <><PageTitle
          title={branch.title}
          currentPage={branch.title} />
          <section className="py-16 bg-gray-50">
              <div className="container mx-auto px-4">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {/* Left Column */}
                      <div className="lg:col-span-4 space-y-6">
                          {/* Google Maps */}
                          <div className="shadow-lg rounded-lg overflow-hidden">
                              <iframe
                                  className="w-full h-[300px]"
                                  src={branch.gmap}
                                  allowFullScreen=""
                                  loading="lazy"
                                  referrerPolicy="no-referrer-when-downgrade"
                              ></iframe>
                          </div>

                          {/* Branch Info Card */}
                          <div className="bg-white p-6 shadow-lg rounded-lg space-y-6">
                              {/* Address */}
                              <div className="flex space-x-4 items-start">
                                  <FontAwesomeIcon icon={faLocationDot} className="text-green-700 text-xl" />
                                  <div>
                                      <h3 className="font-semibold text-lg text-green-700">Address</h3>
                                      <p className="text-gray-700">{branch.address}</p>
                                  </div>
                              </div>

                              {/* Branch Head */}
                              <div className="flex space-x-4 items-start">
                                  <FontAwesomeIcon icon={faIdCard} className="text-green-700 text-xl" />
                                  <div>
                                      <h3 className="font-semibold text-lg text-green-700">{branch.position}</h3>
                                      <p className="text-gray-700">{branch.head}</p>
                                  </div>
                              </div>

                              {/* Contact */}
                              <div className="flex space-x-4 items-start">
                                  <FontAwesomeIcon icon={faPhone} className="text-green-700 text-xl" />
                                  <div>
                                      <h3 className="font-semibold text-lg text-green-700">Call Us</h3>
                                      <p className="text-gray-700 whitespace-pre-line">{branch.contact}</p>
                                  </div>
                              </div>

                              {/* Email */}
                              <div className="flex space-x-4 items-start">
                                  <FontAwesomeIcon icon={faEnvelope} className="text-green-700 text-xl" />
                                  <div>
                                      <h3 className="font-semibold text-lg text-green-700">Email Us</h3>
                                      <p className="text-gray-700">{branch.email}</p>
                                  </div>
                              </div>
                          </div>

                      </div>

                      {/* Right Column */}
                      <div className="lg:col-span-8">
                          <a href={branch.mapLink} target="_blank" rel="noopener noreferrer">
                              <img
                                  src={branch.img}
                                  alt={branch.title}
                                  className="w-full h-auto rounded-lg shadow-lg hover:opacity-95 transition"
                                  loading="lazy" />
                          </a>
                      </div>
                  </div>
              </div>
          </section>
        </>
  );
}
