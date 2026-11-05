/**
 * Everything you need to fill in before launch lives here.
 * See README.md for what each value does.
 */
export const config = {
	/** Your live domain with no trailing slash, e.g. 'https://ascendcalisthenics.app'. */
	siteUrl: '',

	/**
	 * Where the waitlist form posts. Use the form URL from your email tool
	 * (Formspree, Kit, Buttondown, Mailchimp...). While this is empty, the whole
	 * page shows the waitlist as opening soon and collects nothing. Set it and
	 * the form and every sign-up button appear.
	 */
	waitlistEndpoint: '',

	/**
	 * Store links. Once either is set, store buttons replace the waitlist form.
	 * Ascend is Android first, so playStoreUrl comes first; add appStoreUrl for iOS.
	 */
	appStoreUrl: '',
	playStoreUrl: '',

	/** Shown on the privacy page. */
	contactEmail: '',

	/** The credit line in the footer. */
	creator: {
		name: 'Ahmad Pandaog Aquino',
		links: [
			{ label: 'GitHub', href: 'https://github.com/zxcoding123' },
			{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmad-aquino-34b318243/' },
			{ label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61578428396600' }
		]
	}
};

export const isLive = Boolean(config.appStoreUrl || config.playStoreUrl);
export const waitlistOpen = !isLive && Boolean(config.waitlistEndpoint);
export const waitlistPending = !isLive && !config.waitlistEndpoint;

/**
 * Headline variants for ad message match: add ?skill=muscle-up to a link and
 * the hero speaks to that skill. Each pairing is the joint the app rates as
 * heaviest for that skill.
 */
export const headlines: Record<string, { skill: string; joint: string }> = {
	planche: { skill: 'the planche', joint: 'your wrists' },
	'front-lever': { skill: 'the front lever', joint: 'your shoulders' },
	'back-lever': { skill: 'the back lever', joint: 'your shoulders' },
	'muscle-up': { skill: 'the muscle-up', joint: 'your elbows' },
	handstand: { skill: 'the handstand', joint: 'your wrists' },
	'one-arm-pull-up': { skill: 'the one-arm pull-up', joint: 'your elbows' },
	'human-flag': { skill: 'the human flag', joint: 'your shoulders' }
};
