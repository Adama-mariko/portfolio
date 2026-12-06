import type { Education } from '#lib/types/portfolio.ts';

export const education: Education[] = [
	{
		degree: 'Licence 2',
		field: 'Génie Logiciel et Réseaux (IAN-GLR)',
		school: 'Université Virtuelle de Côte d’Ivoire (UVCI)',
		period: 'En cours',
		current: true,
		kind: 'diploma'
	},
	{
		degree: 'BTS',
		school: 'Institut de formation Saint Marie',
		period: '2022 — 2024',
		kind: 'diploma'
	},
	{
		degree: 'Lycée moderne Goffry Kouassi',
		school: 'Sassandra',
		period: '2021 — 2022',
		kind: 'diploma'
	},
	{
		degree: 'Certificat React.js',
		school: 'Udemy',
		period: 'Nov. 2025',
		kind: 'certificate'
	}
];

/** Projet d'études, mis en avant pour les candidatures (Campus France). */
export const studyGoal = {
	title: 'Mon objectif',
	paragraphs: [
		'Mon objectif est de devenir ingénieur en génie logiciel, puis de créer mon propre cabinet d’expertise informatique en Côte d’Ivoire, pour accompagner les entreprises et les administrations dans leur transformation numérique.',
		'Chaque projet me rapproche de cet objectif : aujourd’hui dans la fintech, avec des solutions de paiement Mobile Money et carte, et à travers les applications web et mobiles que je conçois sur mesure, en partant toujours des besoins réels de chaque client.'
	]
};
