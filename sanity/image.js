import createImageUrlBuilder from '@sanity/image-url';

const imageBuilder = createImageUrlBuilder({
	projectId: process.env.SANITY_PROJECT  ?? 'rxta6u0m',
	dataset: 'production',
});

export const urlForImage = (source) => {
	return imageBuilder?.image(source).auto('format').fit('max');
};
