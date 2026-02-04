import { Zap } from 'lucide-react';

const BuildMvp = () => {
	return (
		<div className={`w-full relative overflow-hidden card-grad1 pt-10`}>
			<div className="relative w-full h-full px-6 lg:px-20 py-10">
				<div className="w-full flex flex-col md:flex-row gap-12 justify-between">
					<div className="w-full md:w-1/3 relative mb-8">
						<h1 className="text-3xl md:text-6xl font-bold absolute z-50">
							Why Build a Minimum Viable Product?
						</h1>
						<div className="text-backgroundSecondary text-[350px] absolute -mt-32 bg-blend-overlay opacity-50">
							?
						</div>
					</div>
					<div className="w-full md:w-1/2 mt-60">
						<ul className="space-y-6 text-xl md:text-2xl w-full hover:cursor-pointer">
							<li className="flex gap-2 ">
								<Zap className="mt-2" size={20} />
								<p className="flex-1">
									<span className="text-highlighter">
										Save resources & time
									</span>{' '}
									by testing your project early and with minimal budget.
								</p>
							</li>
							<li className="flex gap-2">
								<Zap className="mt-2" size={20} />
								<p className="flex-1">
									Protects against{' '}
									<span className="text-highlighter">
										unnecessary features that
									</span>{' '}
									can complicate projects and increase costs.
								</p>
							</li>
							<li className="flex gap-2">
								<Zap className="mt-2" size={20} />
								<p className="flex-1">
									Acquire{' '}
									<span className="text-highlighter">
										knowledge, iterate, and minimize risk
									</span>{' '}
									by incorporating real-world insights.
								</p>
							</li>
							<li className="flex gap-2">
								<Zap className="mt-2" size={20} />
								<p className="flex-1">
									Swiftly adjust to current market trends and remain agile to{' '}
									<span className="text-highlighter">
										distinguish yourself in the market.
									</span>
								</p>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
};

export default BuildMvp;
