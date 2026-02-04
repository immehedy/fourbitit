"use client";
import React from "react";
import { Accordion, AccordionBody, AccordionHeader } from "@material-tailwind/react";
import Title from "../../shared/Title";

const FAQ = () => {
  const [open, setOpen] = React.useState(1);
  const handleOpen = (value) => setOpen(open === value ? 0 : value);

  return (
    <div className="mx-auto container">
      <Title title="Frequently Asked Question" />

      <div className="px-60">
        <Accordion open={open === 1}>
          <AccordionHeader onClick={() => handleOpen(1)} className="text-xl text-left">
            How long does software development take?
          </AccordionHeader>
          <AccordionBody>
            <p className={`${open === 1 ? "" : "opacity-0"} text-gray-200 text-base duration-500 mt-2`}>
              We&apos;re not always in the position that we want to be at. We&apos;re constantly growing. We&apos;re
              constantly making mistakes. We&apos;re constantly trying to express ourselves and actualize our dreams.
            </p>
          </AccordionBody>
        </Accordion>

        <Accordion open={open === 2} className="mt-5">
          <AccordionHeader onClick={() => handleOpen(2)} className="text-xl text-left">
            Do they provide product support services after the app development is complete?
          </AccordionHeader>
          <AccordionBody>
            <p className={`${open === 2 ? "" : "opacity-0"} text-gray-200 text-base duration-500 mt-2`}>
              We&apos;re not always in the position that we want to be at. We&apos;re constantly growing. We&apos;re
              constantly making mistakes. We&apos;re constantly trying to express ourselves and actualize our dreams.
            </p>
          </AccordionBody>
        </Accordion>

        <Accordion open={open === 3} className="mt-5">
          <AccordionHeader onClick={() => handleOpen(3)} className="text-xl text-left">
            What is the minimum budget and the project size to complete a project?
          </AccordionHeader>
          <AccordionBody>
            <p className={`${open === 3 ? "" : "opacity-0"} text-gray-200 text-base duration-500 mt-2`}>
              We&apos;re not always in the position that we want to be at. We&apos;re constantly growing. We&apos;re
              constantly making mistakes. We&apos;re constantly trying to express ourselves and actualize our dreams.
            </p>
          </AccordionBody>
        </Accordion>
      </div>
    </div>
  );
};

export default FAQ;
