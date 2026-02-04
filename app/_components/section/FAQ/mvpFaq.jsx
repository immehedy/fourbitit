'use client';
import { ArrowDown } from 'lucide-react';
import { useState } from 'react';

const MvpFaq = () => {
	const [answerBox, setAnswerBox] = useState(1);
	const handleBox = (v) => setAnswerBox(v);

	return (
		<div className={`w-full relative overflow-hidden card-grad2`}>
			<div className="relative w-full h-full px-6 lg:px-20 py-10">
				<div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end">
					<h1 className="text-3xl md:text-6xl uppercase font-bold my-0 md:my-10 flex-1">
						questions?
					</h1>
					<h1 className="text-xl my-0 md:my-10">We have answers</h1>
					<h2></h2>
				</div>
				<div className="py-20 text-white space-y-4">
					<div className="w-full rounded-xl p-2">
						<div className="flex">
							<h2 className="text-xl flex-1">What is MVP development?</h2>
							{/* <ArrowDown /> */}
						</div>
						<p className="text-gray-300 text-xl">
							Creating an MVP involves crafting a basic version of a digital
							product with essential features to gauge user interest before
							committing to full development. This strategy accelerates the
							identification of user needs, allowing companies to tailor
							products to specific requirements swiftly. Moreover, it minimizes
							the risk of investing in an unviable product, leading to
							substantial time and cost savings for businesses.
						</p>
					</div>
					<div className="w-full rounded-xl p-2 ">
						<div className="">
							<h2 className="text-xl ">How does MVP help startups?</h2>
						</div>
						<p className="text-gray-300 text-xl">
							Startups benefit from the MVP as it enables testing and validation
							of their products. Given the numerous assumptions made by
							startups, the MVP serves a pivotal role in validating these
							assumptions. It facilitates swift validation and feasibility
							testing through rapid prototyping, effectively mitigating
							associated risks. Crucially, the MVP contributes significantly to
							the improvement of the final product for the startup.
						</p>
					</div>
					<div className="w-full rounded-xl p-2 ">
						<h2 className="text-xl ">
							Why outsourcing from an MVP development company is ideal?
						</h2>
						<p className="text-gray-300 text-xl">
							Outsourcing MVP development is optimal for accessing specialized
							expertise, ensuring faster turnaround. Hiring external experts
							offers superior technical consultation, often more cost-effective
							than maintaining an in-house team. External perspectives from an
							outsourced company provide unbiased insights, aiding informed
							design decisions. With ample resources and rapid development
							capabilities, outsourcing ensures efficient product development
							and testing.
						</p>
					</div>

					<div className="w-full rounded-xl p-2 ">
						<h2 className="text-xl ">
							How much does it cost to develop an MVP?
						</h2>
						<p className="text-gray-300 text-xl">
							Our MVP development service begins at a base cost of $1,000, with
							the potential for customization based on your desired
							deliverables. We provide flexibility through adaptable payment
							plans and extend discounts for extended projects. Feel free to
							reach out for a complimentary consultation and receive a
							no-obligation quote for your specific project.
						</p>
					</div>

					<div className="w-full rounded-xl p-2 ">
						<h2 className="text-xl ">Can I give you an NDA to sign?</h2>
						<p className="text-gray-300 text-xl">
							If your idea is super top secret, then we can have our developers
							sign your NDA.
						</p>
					</div>

					<div className="w-full rounded-xl p-2 ">
						<h2 className="text-xl ">How often do I get updates?</h2>
						<p className="text-gray-300 text-xl">
							After the scope is defined you will get weekly progress updates.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default MvpFaq;
