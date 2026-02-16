import { useWindowSize } from "@uidotdev/usehooks";
import { Send, MapPin } from "lucide-react";

const TalkToUs = () => {
  const { width } = useWindowSize();
  return (
    <div
      id="contact"
      className="mx-auto grid grid-cols-1 md:grid-cols-2 container px-14 md:px-5 xl:px-[10vw]">
      <div className="w-full flex justify-center md:justify-end md:hidden">
        <img src="/contact.png" alt="Contact us" height="200px" />
      </div>
      <div className="w-full text-gray-500 flex flex-col justify-center">
        <div className="text-center md:text-left">
          <p className="text-2xl md:text-3xl lg:text-4xl gradianText">
            {" "}
            Want to Talk to Us?
          </p>
          <div className="flex items-center justify-center md:justify-start gap-2 mt-1 md:mt-4">
            <Send size={width < 1024 ? 20 : 30} className="text-gray-400" />
            <a
              target="_blank"
              href="mailto:info@fourbitit.com"
              className="text-lg md:text-xl lg:text-2xl">
              {" "}
              info@fourbitit.com
            </a>
          </div>
        </div>

        <div className="mt-5 md:mt-10">
          <p className="text-2xl md:text-3xl lg:text-4xl gradianText text-center md:text-left">
            {" "}
            We are Here!!
          </p>
          <div className="flex items-center justify-center md:justify-start gap-2 mt-1 md:mt-4">
            <MapPin size={width < 1024 ? 20 : 30} className="text-gray-400" />
            <p className="text-lg md:text-xl lg:text-2xl">
              {" "}
              Wari, Dhaka, Bangladesh.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full md:flex justify-end hidden">
        <img src="/contact.png" alt="Contact us" height="400px" />
      </div>
    </div>
  );
};

export default TalkToUs;
