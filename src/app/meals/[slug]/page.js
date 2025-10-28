import { use } from 'react';

import Image from 'next/image';
import { notFound } from 'next/navigation';

import classes from './page.module.css';

import { getMealBySlug } from '@/lib/meals';

export const generateMetadata = async ({ params }) => {
	const { slug } = await params;
	const meal = await getMealBySlug(slug);

	if (!meal) {
		return notFound();
	}

	return {
		title: meal.title,
		description: meal.summary,
	};
};

const MealDetailsPage = ({ params }) => {
	const { slug } = use(params);
	const meal = use(getMealBySlug(slug));

	if (!meal) {
		notFound();
	}

	const instruction = meal.instructions
		? meal.instructions.replace(/\n/g, '<br />')
		: '';

	return (
		<>
			<header className={classes.header}>
				<div className={classes.image}>
					<Image
						fill
						alt={meal?.title}
						src={meal?.image}
						sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
					/>
				</div>
				<div className={classes.headerText}>
					<h1>{meal?.title}</h1>
					<p className={classes.creator}>
						by <a href={`mailto:${meal.creator_email}`}>Name</a>
					</p>
					<p className={classes.summary}>{meal.summary}</p>
				</div>
			</header>
			<main>
				<p
					className={classes.instructions}
					dangerouslySetInnerHTML={{
						__html: instruction,
					}}
				></p>
			</main>
		</>
	);
};

export default MealDetailsPage;
