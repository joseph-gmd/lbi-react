// src/data/ecpayServices.js

// 📂 Import all images
import pldt from "../assets/img/other-payment/pldt.png";
import globe from "../assets/img/other-payment/globe.png";
import converge from "../assets/img/other-payment/converge.png";
import cignal from "../assets/img/other-payment/cignal.png";
import integranet from "../assets/img/other-payment/integranet.png";

import gcash from "../assets/img/other-payment/gcash.png";
import maya from "../assets/img/other-payment/maya.svg";
import autosweep from "../assets/img/other-payment/autosweep.jpg";
import easytrip from "../assets/img/other-payment/easytrip.jpg";

import batelec2 from "../assets/img/other-payment/batelec2.png";
import meralco from "../assets/img/other-payment/meralco.png";
import mlwd from "../assets/img/other-payment/mlwd.jpg";
import sjwd from "../assets/img/other-payment/sjwd.png";
import lagunaWater from "../assets/img/other-payment/laguna-water.jpg";

import chinabank from "../assets/img/other-payment/chinabank.png";
import metrobank from "../assets/img/other-payment/metrobank.jpg";
import aub from "../assets/img/other-payment/aub.png";
import bpi from "../assets/img/other-payment/bpi.png";
import sb from "../assets/img/other-payment/sb.png";

import dito from "../assets/img/other-payment/dito.jpg";
import smart from "../assets/img/other-payment/smart.png";

import ltfrb from "../assets/img/other-payment/ltfrb.png";
import dfa from "../assets/img/other-payment/dfa.png";
import pagibig from "../assets/img/other-payment/pagibig.jpg";
import sss from "../assets/img/other-payment/sss.png";

// 📑 Define services
const ecpayServices = [
  {
    title: "Cable and Internet",
    delay: 100,
    items: [
      { img: pldt, name: "PLDT" },
      { img: globe, name: "GLOBE" },
      { img: converge, name: "CONVERGE ICT SOLUTIONS INC" },
      { img: cignal, name: "CIGNAL" },
      { img: integranet, name: "INTEGRANET NETWORK SERVICES" },
    ],
  },
  {
    title: "E-Wallet and RFID",
    delay: 200,
    items: [
      { img: gcash, name: "GCASH" },
      { img: maya, name: "MAYA" },
      { img: autosweep, name: "AUTOSWEEP" },
      { img: easytrip, name: "EASYTRIP" },
    ],
  },
  {
    title: "Electricity and Water",
    delay: 300,
    items: [
      { img: batelec2, name: "BATANGAS II ELECTRIC COOPERATIVE INC. (BATELEC 2)" },
      { img: meralco, name: "MERALCO KURYENTE LOAD" },
      { img: mlwd, name: "METRO LIPA WATER DISTRICT" },
      { img: sjwd, name: "SAN JUAN WATER DISTRICT" },
      { img: lagunaWater, name: "LAGUNA WATER CORPORATION" },
    ],
  },
  {
    title: "Credit Cards",
    delay: 100,
    items: [
      { img: chinabank, name: "CHINA BANKING CORPORATION (CHINABANK)" },
      { img: metrobank, name: "METROBANK (METROBANK CARD)" },
      { img: aub, name: "ASIA UNITED BANK CREDIT CARDS" },
      { img: bpi, name: "BPI CREDIT CARD" },
      { img: sb, name: "SECURITY BANK MASTERCARD" },
    ],
  },
  {
    title: "Load",
    delay: 200,
    items: [
      { img: globe, name: "GLOBE TELECOMMUNICATIONS" },
      { img: pldt, name: "PLDT" },
      { img: dito, name: "DITO TELECOMMUNITY" },
      { img: smart, name: "SMART COMMUNICATIONS" },
    ],
  },
  {
    title: "Government Agencies",
    delay: 300,
    items: [
      { img: ltfrb, name: "LAND TRANSPORTATION FRANCHISING AND REGULATORY BOARD" },
      { img: dfa, name: "DEPARTMENT OF FOREIGN AFFAIRS" },
      { img: pagibig, name: "PAG-IBIG FUND" },
      { img: sss, name: "SOCIAL SECURITY SYSTEM" },
    ],
  },
];

export default ecpayServices;
