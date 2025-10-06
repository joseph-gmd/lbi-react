import regular from "../assets/img/deposits/regular.png";
import ctd from "../assets/img/deposits/ctd.png";
import std from "../assets/img/deposits/std.png";

const depositProducts = [
  {
    title: "Regular Savings",
    img: regular,
    description:
      "Withdrawable anytime with a withdrawal slip and passbook, requiring a minimum initial deposit of ₱1,000.00.",
    link: "deposits/regular-savings",
    delay: 200,
    details: {
      subdescription: "Start your journey to financial freedom with our Regular Savings Account. It’s the perfect way to set aside money consistently and watch your savings grow over time. Withdrawable anytime with a withdrawal slip and passbook, requiring a minimum initial deposit of ₱1,000.00.",
      initialDeposit: "1,000.00*",
      monthlyADB: "1,000.00*",
      dailyBalance: "1,000.00*",
    },
  },
  {
    title: "Time Deposit",
    img: ctd,
    description:
      "Evidenced by certificates and requiring a minimum initial deposit of ₱10,000.00 with a minimum term of 30 days.",
    link: "deposits/time-deposit",
    delay: 300,
    details: {
      subdescription: "Our Time Deposit offers a secure and rewarding way to save. By committing your funds for a fixed period, you can earn higher interest rates than regular savings accounts. Evidenced by certificates and require a minimum initial deposit of ₱10,000.00 with a minimum term of 30 days.",
      initialDeposit: "10,000.00*",
      monthlyADB: "10,000.00*",
      dailyBalance: "10,000.00*",
    },
  },
  {
    title: "Special Time Deposit",
    img: std,
    description:
      "Evidenced by certificates and requiring a minimum initial deposit of ₱50,000.00 with a minimum term of 5 years.",
    link: "deposits/special-time-deposit",
    delay: 400,
    details: {
      subdescription: "Commit your funds for 5 years and reap the rewards of higher interest rates. Our Special Time Deposit is a long-term investment solution designed to help you achieve your financial goals. Evidenced by a passbook and require a minimum initial deposit of ₱50,000.00 with a minimum term of 5 years.",
      initialDeposit: "50,000.00*",
      monthlyADB: "50,000.00*",
      dailyBalance: "50,000.00*",
    },
  },
];

export default depositProducts;
