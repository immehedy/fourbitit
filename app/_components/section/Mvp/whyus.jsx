const MvpWhyUs = () => {
	return (
		<div className={`w-full relative overflow-hidden why-grad`}>
			<div className="relative w-full h-full px-6 lg:px-20 py-10">
				<div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end">
					<h1 className="text-3xl md:text-6xl uppercase font-bold my-0 md:my-10 flex-1">
						Development
					</h1>
					<h1 className="text-xl my-0 md:my-10">Why you should work with us</h1>

				</div>
				<div className="py-20 text-white grid grid-cols-1 lg:grid-cols-3 gap-6">
					<div className="w-full rounded-xl p-4 md:p-[30px] silver-grad col-span-2 grid-flow-row justify-between">
						<h2 className="text-2xl md:text-4xl">
							We work with the best code tool in the market
						</h2>
						<div className="mb-20"></div>
						<p className="text-gray-300">
							Opting for a Mordan JavaScript framework enables the creation of
							highly customized and fully functional applications at an
							incredibly fast pace, ensuring the efficient and timely delivery
							of your project.
							{/* Building with a javascript framework means you get highly
							customized and fully functional apps in record time. */}
						</p>
					</div>
					<div className="w-full rounded-xl p-4 md:p-[30px] silver-grad col-span-2 lg:col-span-1 grid-flow-row justify-between">
						<h2 className="text-2xl md:text-4xl">We save you money</h2>
						<div className="mb-20"></div>
						<p className="text-gray-300">
							Testing an idea can be hard and expensive especially for
							non-technical people. Our mvp offer is as low as it gets.
						</p>
					</div>
					<div className="w-full rounded-xl p-4 md:p-[30px] silver-grad col-span-2 lg:col-span-1 grid-flow-row justify-between">
						<h2 className="text-2xl md:text-4xl">We shape brand</h2>
						<div className="mb-20"></div>
						<p className="text-gray-300">
							We offer end-to-end solutions for brands, including product
							design, UI/UX development, content creation, and SEO optimization.
						</p>
					</div>
					<div className="w-full rounded-xl p-4 md:p-[30px] silver-grad col-span-2">
						<h2 className="text-2xl md:text-4xl">We enable you to continue building</h2>
						<div className="mb-20"></div>
						<p className="text-gray-300">
							If you're satisfied with your prototype and want to continue
							building, you get to subscribe to one of our flexible developer
							plans and or fixed-rate build options.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default MvpWhyUs;
