const CaseHero = () => {
	return (
		<div className="w-full h-[425px] md:h-[400px] relative overflow-hidden">
			<div className="relative w-full h-full">
				<div className="h-full w-full absolute z-10 flex justify-center items-center">
					<div className="text-white z-20 grid grid-cols-5 h-full w-full px-10 md:px-14 lg:px-24 xxl:px-32">
						<div className="col-span-5 md:col-span-4 h-full mt-32 md:-mt-5 lg:-mt-10 flex md:items-center">
							<div className="">
								<p className="text-[12px] md:text-[14px] lg:text-xl  gradianText font-bold leading-10 md:leading-[50px] lg:leading-[100px] xl:leading-[100px] text-center md:text-left">
									Case Study
								</p>
								<p className="text-3xl md:text-[30px] lg:text-[40px]  tracking-[2px] mt-1 text-gray-300 opacity-60 text-center md:text-left">
									We've assisted over <br className="block md:hidden" /> 15
									companies with <br className="hidden md:block" />
									tech solutions.
								</p>
							</div>
						</div>

						{/* <div className="col-span-5 w-full md:hidden flex justify-center items-center">
							<div className="flex gap-12 justify-center backdrop-blur-xl bg-white/10 p-3 h-fit rounded-full">
								<div className="w-10 h-10 rounded-full flex justify-center items-center shadow-md shadow-black">
									<a
										target="_blank"
										href="https://linkedin.com/company/fourbithq/about">
										<Linkedin size={'20px'} className="text-gray-200" />
									</a>
								</div>
								<div className="w-10 h-10 rounded-full flex justify-center items-center shadow-md shadow-black">
									<a
										target="_blank"
										href="https://join.slack.com/t/slack-7sj6658/shared_invite/zt-26wxygvxz-aMBNOEHQmy8QgWjupYN_iQ">
										<Slack size={'20px'} className="text-gray-200" />
									</a>
								</div>
								<div className="w-10 h-10 rounded-full flex justify-center items-center shadow-md shadow-black">
									<a target="_blank" href="https://github.com/fourbit-io">
										<Github size={'20px'} className="text-gray-200" />
									</a>
								</div>
							</div>
						</div> */}
					</div>
				</div>

				<img
					src="/background2.webp"
					alt="bg2"
					className="absolute h-full w-full bottom-0 object-cover"
				/>
				<img
					src="/background3.webp"
					alt="bg3"
					className="absolute right-0 bottom-0 h-[80%] md:h-full"
				/>
			</div>
		</div>
	);
};

export default CaseHero;
