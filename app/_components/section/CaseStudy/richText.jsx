import { urlForImage } from '@/sanity/image';
import Image from 'next/image';

export const myPortableTextComponents = {
	types: {
		image: ({ value }) => (
			<div className='my-4'>
				<Image
					src={urlForImage(value).url()}
					alt="Post"
					width={700}
					height={700}
				/>
			</div>
		),
	},
	block: {
		// Ex. 1: customizing common block types
		h1: ({ children }) => <h1 className="text-3xl my-2 mt-8">{children}</h1>,
		h2: ({ children }) => <h2 className="text-2xl my-2 mt-8">{children}</h2>,
		h3: ({ children }) => <h3 className="text-xl my-2 mt-8">{children}</h3>,
		blockquote: ({ children }) => (
			<blockquote className="border-l-purple-500">{children}</blockquote>
		),

		// Ex. 2: rendering custom styles
		customHeading: ({ children }) => (
			<h2 className="text-lg text-primary text-purple-700">{children}</h2>
		),
	},
};
