import { HandIcon } from "lucide-react";
import Link from "next/link";
const contactMail = "mailto:info@fourbitit.com";

const Contact = () => {
  return (
    <div className="w-full h-[250px] text-white text-center py-10 bg-[url('https://images.pexels.com/photos/19704701/pexels-photo-19704701/free-photo-of-wave-on-seashore-in-birds-eye-view.jpeg?auto=compress&cs=tinysrgb&w=640&h=440&dpr=2')] bg-cover bg-no-repeat bg-blend-darken">
      <div className="w-full h-[250px] backdrop-brightness-50 md:backdrop-brightness-100">
        <h2 className="text-xl md:text-3xl my-4">
          Ready to bring your <span>ideas to life?</span>
        </h2>
        <Link
          href={
            process.env.contactForm ? `${process.env.contactForm}` : contactMail
          }>
          <div className="text-lg md:text-xl flex justify-center gap-2 mb-4 hover:underline transition-all">
            Start by saying Hi!
            <HandIcon />
          </div>
        </Link>
        <Link
          href={
            process.env.NEXT_PUBLIC_CONTACT_MAIL
              ? `mailto:${process.env.NEXT_PUBLIC_CONTACT_MAIL}`
              : contactMail
          }>
          info@fourbitit.com
        </Link>
      </div>
    </div>
  );
};

export default Contact;
