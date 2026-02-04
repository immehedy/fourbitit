import MvpHero from '../_components/section/Mvp/hero';
import { Figtree } from 'next/font/google';
import MvpWhyUs from '../_components/section/Mvp/whyus';
import BuildMvp from '../_components/section/Mvp/buildmvp';
import LetsTalk from '../_components/section/Mvp/letstalk';
import Contact from '../_components/section/Contact';
import MvpFaq from '../_components/section/FAQ/mvpFaq';

const font_Figtree = Figtree({
	subsets: ['latin'],
	weight: ['300', '400', '700', '900'],
});

export default function MVP() {
	return (
		<main className={`${font_Figtree.className}`}>
			<MvpHero />
			<MvpWhyUs />
			<LetsTalk />
			<BuildMvp />
			<Contact />

			<MvpFaq />
			<Contact />
		</main>
	);
}
