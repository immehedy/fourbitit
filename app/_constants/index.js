import { BsCodeSlash, BsAndroid2 } from "react-icons/bs";
import { AiTwotoneShop } from "react-icons/ai";
import { LiaIndustrySolid } from "react-icons/lia";
import { BsWordpress } from "react-icons/bs";
import {
  Node,
  Js,
  Laravel,
  Python,
  NextJs,
  Nest,
  Svelte,
  Postgresql,
  Mongodb,
  MySql,
  TailwindCSS,
  ReactQuery,
  Redux,
  AWS,
  Azure,
  GCP,
  Vercel,
  Docker,
  PHP,
  GO,
  Figma,
  React,
  Typescript,
} from "../_components/shared/techstack";

export const StaticData = {
  navlinks: [
    {
      item: "Engagement",
      url: "#engagement",
    },
    {
      item: "Services",
      url: "#services",
    },

    {
      item: "Roadmap",
      url: "#roadmap",
    },
    {
      item: "Projects",
      url: "#portfolio",
    },
    {
      item: "Contact",
      url: "#contact",
    },
  ],
  engagement: {
    title: "What is your preferred engagement model",
    models: [
      {
        logo: "/expand.png",
        title: "Extend your development team",
        content: [
          "Speed up projects by integrating new members.",
          "Expand expertise and foster innovation effectively.",
          "Drive efficiency through the integration of professionals.",
        ],
      },
      {
        logo: "/hireDedicatedTeam.png",
        title: "Hire a dedicated team",
        content: [
          "Maximize productivity with committed professionals.",
          "Reliable team ensures consistent project progress.",
          "Focus on core activities with dedicated team.",
        ],
      },
      {
        logo: "/buildProductScratch.png",
        title: "Build product from scratch",
        content: [
          "Transform vision into innovative reality.",
          "Unique product tailored to your goals.",
          "Support to create market-ready product.",
        ],
      },
      {
        logo: "/maintain.png",
        title: "Maintain your solution",
        content: [
          "Get full support for your IT product.",
          "Comprehensive support for updates and troubleshooting.",
          "Streamline operations with reliable maintenance services.",
        ],
      },
    ],
  },
  services: {
    title: "Services we provide",
    models: [
      {
        title: "Web Applications",
        content:
          "Maximize your business's capabilities with our user-friendly web application solutions.",
        icon: BsCodeSlash,
      },
      {
        title: "Mobile Applications",
        content:
          "Elevate your on-the-go experience with our feature-packed mobile app.",
        icon: BsAndroid2,
      },
      {
        title: "Marketplace Applications",
        content:
          "Discover, shop, and sell with ease on our vibrant marketplace app.",
        icon: AiTwotoneShop,
      },
      {
        title: "ERP Solutions",
        content:
          "Streamline your operations and elevate productivity with our comprehensive ERP solutions.",
        icon: LiaIndustrySolid,
      },
      {
        title: "Wordpress Applications",
        content:
          "Power your online presence with our customized WordPress solutions.",
        icon: BsWordpress,
      },
    ],
  },
  projects: {
    models: [
      {
        title: "Inventory Management System",
        type: "SaaS",
        content:
          "IMS: Your one-stop destination for premium furniture and home decor. Explore a curated marketplace of quality furnishings.",
        image: "/imsMockup.png",
        url: "https://4bims.fourbitit.com/",
      },
      {
        title: "Woofmeets",
        type: "Marketplace",
        content:
          "Discover a world of pet care and services at WoofMeets! From grooming to boarding, connect with trusted providers on our pet-centric marketplace.",
        image: "/woofmeetsMockup.png",
        url: "https://woofmeets.com",
      },

      {
        title: "Elev3n",
        type: "Marketplace",
        content: "Elev3n: Elevate Your Healing Journey.",
        stacks: "Stacks: NextJS, Express JS, Postgres, AWS",
        image: "/elev3nMockup.png",
        url: "https://elev3n.fourbitit.com",
      },
      {
        title: "Better Return",
        type: "AI driven SAAS",
        content:
          "Elevate your sports betting game with Better Return App: Your winning edge in sports wagering!",
        image: "/betterReturnMockup.png",
        url: "https://app.betterreturn.net",
      },
      {
        title: "Revenue Roll",
        type: "SaaS",
        content:
          "Revenue Roll, a dynamic SaaS tool, calculates investment revenue, enabling precise financial projections & optimizing growth strategies effortlessly.",
        image: "/revenueRollMockup.png",
        url: "https://revenueroll.com",
      },
      {
        title: "Furniture Villa",
        type: "E-Commerce",
        content:
          "Your one-stop e-commerce haven for exquisite furniture & stylish home decor. Discover, shop, and transform your space effortlessly!",
        image: "/furnitureVillaMockup.png",
        url: "#",
      },
    ],
  },
  approach: {
    title: "How we approach projects",
    subHeading:
      "Regardless of dedicated IT team, a functional application or an amazing UX/UI experience to implemnt in your system.",
    models: [
      {
        approach1: { sl: "1", title: "Exploration & Product Analysis" },
        approach2: { sl: "2", title: "Product Design" },
      },
      {
        approach1: { sl: "3", title: "Software Development" },
        approach2: { sl: "4", title: "Service & Management" },
      },
    ],
  },

  Headings: {
    engagement: {
      title: "Engagement",
      subtitle: "Preferred Engagement Model",
    },
    stacks: {
      title: "Technology",
      subtitle: "Versatile Tech Stacks Used",
    },
    services: {
      title: "Our Services",
      subtitle: "Crafts we are best at!!",
    },
    roadmap: {
      title: "Product Roadmap",
      subtitle: "How we deliver product",
    },
    portfolio: {
      title: "Fourbit Projects",
      subtitle: "Browse amazing client stories",
    },
    // engagement: {
    //   title: "Engagement",
    //   subtitle: "Your Preferred Engagement Model",
    // },
  },

  techStacks: {
    size: 60,
    Icons: [
      {
        title: "Javascript",
        Logo: Js,
        gradiantColors: ["#6e6b1a", "#868821", "#9ea629", "#b5c532", "#cbe63d"],
      },
      {
        title: "Python",
        Logo: Python,
        gradiantColors: [
          "#163345",
          "#16415d",
          "#184f77",
          "#215d91",
          "#326aac",
          "#785d0e",
          "#98750f",
          "#b98d0e",
          "#dba60c",
          "#ffc007",
        ],
      },
      { title: "Typescript", Logo: Typescript },
      { title: "PHP", Logo: PHP },
      {
        title: "Node",
        Logo: Node,
        gradiantColors: ["#1b4e25", "#20722f", "#269938", "#2fc13e", "#3dea42"],
      },
      { title: "Golang", Logo: GO },
      {
        title: "Laravel",
        Logo: Laravel,
        gradiantColors: ["#4b1613", "#70201d", "#972927", "#bf3332", "#ea3d3d"],
      },

      {
        title: "Next",
        Logo: NextJs,
      },

      { title: "Nest", Logo: Nest },
      { title: "Svelte", Logo: Svelte },
      { title: "React", Logo: React },
      { title: "TailwindCSS", Logo: TailwindCSS },
      { title: "Redux", Logo: Redux },
      { title: "Figma", Logo: Figma },
      { title: "Postgresql", Logo: Postgresql },
      { title: "Mongodb", Logo: Mongodb },
      { title: "MySQL", Logo: MySql },

      { title: "Amazon Web", Logo: AWS },
      { title: "Azure", Logo: Azure },
      { title: "Google Cloud", Logo: GCP },
      // { title: "Vercel", Logo: Vercel },
      { title: "Docker", Logo: Docker },
    ],
  },

  sectionSpace: {
    sm: 10,
    md: 36,
    xl: 30,
  },
};
