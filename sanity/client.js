import { createClient } from '@sanity/client';

const config = {
	projectId: process.env.SANITY_PROJECT  ?? 'rxta6u0m',
	dataset: 'production',
	useCdn:'false',
	apiVersion: '2023-07-16',
	
};

const sanityClient = createClient(config);

export default sanityClient;