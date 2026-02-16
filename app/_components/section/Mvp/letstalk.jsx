import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Marquee from "react-fast-marquee";
const contactMail = "mailto:info@fourbitit.com";

const LetsTalk = () => {
  return (
    <div className="bg-white text-black text-3xl py-4">
      <Link
        href={
          process.env.NEXT_PUBLIC_CONTACT_MAIL
            ? `mailto:${process.env.NEXT_PUBLIC_CONTACT_MAIL}`
            : contactMail
        }>
        <Marquee pauseOnHover>
          <p className="mx-2 md:mx-6">Let's Talk</p>
          <div className="mx-2 md:mx-6 border rounded-full p-1 bg-[#5446ED] text-white">
            <ArrowUpRight size={30} />
          </div>
          <p className="mx-2 md:mx-6">Let's Talk</p>
          <div className="mx-2 md:mx-6 border rounded-full p-1 bg-[#8254E3] text-white">
            <ArrowUpRight size={30} />
          </div>
          <p className="mx-2 md:mx-6">Let's Talk</p>
          <div className="mx-2 md:mx-6 border rounded-full p-1 bg-[#5446ED] text-white">
            <ArrowUpRight size={30} />
          </div>
          <p className="mx-2 md:mx-6">Let's Talk</p>
          <div className="mx-2 md:mx-6 border rounded-full p-1 bg-[#8254E3] text-white">
            <ArrowUpRight size={30} />
          </div>
          <p className="mx-2 md:mx-6">Let's Talk</p>
          <div className="mx-2 md:mx-6 border rounded-full p-1 bg-[#5446ED] text-white">
            <ArrowUpRight size={30} />
          </div>
          <p className="mx-2 md:mx-6">Let's Talk</p>
          <div className="mx-2 md:mx-6 border rounded-full p-1 bg-[#8254E3] text-white">
            <ArrowUpRight size={30} />
          </div>
          <p className="mx-2 md:mx-6">Let's Talk</p>
          <div className="mx-2 md:mx-6 border rounded-full p-1 bg-[#5446ED] text-white">
            <ArrowUpRight size={30} />
          </div>
          <p className="mx-2 md:mx-6">Let's Talk</p>
          <div className="mx-2 md:mx-6 border rounded-full p-1 bg-[#8254E3] text-white">
            <ArrowUpRight size={30} />
          </div>
          <p className="mx-2 md:mx-6">Let's Talk</p>
          <div className="mx-2 md:mx-6 border rounded-full p-1 bg-[#5446ED] text-white">
            <ArrowUpRight size={30} />
          </div>
          <p className="mx-2 md:mx-6">Let's Talk</p>
          <div className="mx-2 md:mx-6 border rounded-full p-1 bg-[#8254E3] text-white">
            <ArrowUpRight size={30} />
          </div>
        </Marquee>
      </Link>
    </div>
  );
};

export default LetsTalk;
