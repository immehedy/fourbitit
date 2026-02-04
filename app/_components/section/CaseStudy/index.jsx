import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const CaseStudyItem = ({ data }) => {
	console.log(data);
	return (
		<div className="card-grad2 text-white p-4 md:p-12 rounded grid grid-cols-1 md:grid-cols-2 gap-4">
			<div>
				<h4 className="text-base md:text-2xl font-medium">{data?.name}</h4>
				<h2 className="text-xl md:text-3xl my-6 font-thin">{data?.title}</h2>
				<p className="text-gray-500">{data?.industry}</p>
				<p className="text-gray-500">{data?.location}</p>

				<Link
					className="flex gap-1 mt-4"
					href={`/case-study/${data?.slug?.current}`}>
					View Case <ArrowRight />{' '}
				</Link>
			</div>

			<div className="bg-gray-200 mx-auto flex justify-center">
				{data?.image && (
					<Image
						width={0}
						height={0}
						sizes="100vw"
						className="w-full md:max-w-[320px]"
						alt="project"
						src={data?.image}
					/>
				)}
			</div>
		</div>
	);
};

export default CaseStudyItem;
