/** Section 1: the pitch. Every visible word of the section lives here. */

export const pitch = {
	/** One entry per line on wide screens. */
	headline: ['Ask the 3GPP specs.', 'Get the clause, not a guess.'],
	subline:
		'Answers questions on 5G architecture (TS 23.501), 5G NAS (TS 24.501) and 4G NAS (TS 24.301), straight from the spec text, with clause references.',
	primaryCta: { label: 'Try it', href: '#demo' },
	secondaryCta: { label: 'See how it works', href: '#pipeline' },

	/** The rendered picture (static/hero/): one sheet per chunk in data/chunks, clause 5.9.4 lifted out. */
	picture: {
		alt: 'Thousands of paper sheets standing in waves, with one sheet lifted out: TS 23.501 clause 5.9.4, its key lines highlighted.',
		caption: 'One sheet for each of the 6,124 passages in the index. Clause 5.9.4 is lifted out.'
	},

	/**
	 * Example answer. The answer is golden-set Q4 exactly as recorded in
	 * eval/runner_results_v2_low5k_full.json; the lines are from clause 5.9.4.
	 */
	preview: {
		title: 'Check the answer against its clause',
		question: 'What is the structure of the 5G-GUTI?',
		answer: {
			lead: 'The 5G-GUTI is composed of two parts:',
			parts: [
				{
					term: 'GUAMI',
					text: 'the Globally Unique AMF Identifier, which itself is made of MCC, MNC, AMF Region ID, AMF Set ID, and AMF Pointer.'
				},
				{
					term: '5G-TMSI',
					text: 'the temporary mobile subscriber identity that uniquely identifies the UE within the AMF(s) identified by the GUAMI.'
				}
			]
		},
		source: {
			spec: '3GPP TS 23.501',
			page: 'Release 17',
			clause: '5.9.4',
			title: '5G Globally Unique Temporary Identifier',
			lines: [
				{ text: 'The 5G-GUTI shall be structured as:', mark: false },
				{ text: '<5G-GUTI> := <GUAMI> <5G-TMSI>', mark: true },
				{ text: '[…]', mark: false },
				{ text: 'The Globally Unique AMF ID (GUAMI) shall be structured as:', mark: false },
				{ text: '<GUAMI> := <MCC> <MNC> <AMF Region ID> <AMF Set ID> <AMF Pointer>', mark: true }
			]
		},
		caption: 'A recorded answer from the 9 November 2026 test run, with the clause it cites'
	},

	problem: {
		title: 'Similar names, different systems',
		body: 'The three specs share vocabulary but not meaning. General chatbots blend them; this one is built to keep them apart.',
		sides: {
			a: { name: '4G', spec: 'TS 24.301' },
			b: { name: '5G', spec: 'TS 23.501 and TS 24.501' }
		},
		pairs: [
			{ a: 'GUTI', b: '5G-GUTI' },
			{ a: 'Attach', b: 'Registration' },
			{ a: 'MME', b: 'AMF' }
		]
	},

	audience: {
		title: 'Built for',
		items: [
			'Protocol and test engineers',
			'Core-network developers',
			'Engineers learning 4G/5G NAS'
		]
	},

	/** Number tiles. Keep every claim exactly as measured (see the Evals section). */
	tiles: [
		{ value: '0', unit: 'of 11', label: 'made-up answers on questions the specs don’t cover' },
		{ value: '5/5', unit: '', label: 'off-topic questions refused before any LLM call' },
		{ value: '1', unit: 'LLM call', label: 'per question, nothing more' },
		{ value: '5–7', unit: 's', label: 'median time to an answer' }
	],
	tilesNote: { label: 'How we measured this', href: '#evals' }
};
