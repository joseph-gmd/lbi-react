export default function DepositOverview({ details }) {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto text-center mb-12" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">Overview</h2>
        <p className="text-gray-800 italic">{details.subdescription}</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Minimum initial deposit */}
        <div
          className="bg-white shadow-md rounded-2xl p-6 text-center hover:shadow-lg transition"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h3 className="text-lg text-green-900 font-semibold mb-3">
            Minimum Initial <br /> Deposit
          </h3>
          <div className="flex flex-col items-center mb-4">
            <p className="text-sm text-gray-500">Php</p>
            <h4 className="text-4xl font-bold text-green-600">
              {details.initialDeposit}
            </h4>
          </div>
          <p className="text-gray-600 text-sm">
            Amount needed to open your LBI {details.title}.
          </p>
        </div>

        {/* Required Minimum Monthly ADB */}
        <div
          className="bg-white shadow-md rounded-2xl p-6 text-center hover:shadow-lg transition"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <h3 className="text-lg text-green-900 font-semibold mb-3">
            Required Minimum Monthly ADB
          </h3>
          <div className="flex flex-col items-center mb-4">
            <p className="text-sm text-gray-500">Php</p>
            <h4 className="text-4xl font-bold text-green-600">
              {details.monthlyADB}
            </h4>
          </div>
          <p className="text-gray-600 text-sm">
            ADB is the average daily balance in your account for the month.
          </p>
        </div>

        {/* Required daily balance to earn interest */}
        <div
          className="bg-white shadow-md rounded-2xl p-6 text-center hover:shadow-lg transition"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <h3 className="text-lg text-green-900 font-semibold mb-3">
            Required Daily Balance to Earn Interest
          </h3>
          <div className="flex flex-col items-center mb-4">
            <p className="text-sm text-gray-500">Php</p>
            <h4 className="text-4xl font-bold text-green-600">
              {details.dailyBalance}
            </h4>
          </div>
          <p className="text-gray-600 text-sm">
            Maintain your daily balance to earn interest quarterly.
          </p>
        </div>

        {/* Extra Info */}
        <div
          className="bg-white shadow-md rounded-2xl p-6 text-center hover:shadow-lg transition"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <h3 className="text-lg text-green-900 font-semibold mb-3">Maximize Your Earnings!</h3>
          <p className="text-gray-600 text-sm">
            Explore our interest rates and discover the potential of your
            savings. Contact us today to learn how your money can grow with Lipa
            Bank Inc.
          </p>
        </div>
      </div>
    </section>
  );
}
