import { Suspense } from 'react';

import Link from 'next/link';

import MealsGrid from '@/components/meals/meals-grid';

import { getAllMeals } from '../../../lib/meals';

import LoadingMealsPage from './loading-out';

import classes from './page.module.css';

export const metadata = {
	title: 'All Meals',
	description: 'Browse all meals shared by the community.',
};

const Meals = async () => {
	const meals = await getAllMeals();

	return <MealsGrid meals={meals} />;
};

const MealsPage = () => {
	return (
		<>
			<header className={classes.header}>
				<h1>
					Delicious meals, created{' '}
					<span className={classes.highlight}>by you</span>
				</h1>
				<p>
					Choose your favorite recipe and cook it yourself. It`s easy and fun
				</p>
				<p className={classes.cta}>
					<Link href="/meals/share">Share your own meal recipe!</Link>
				</p>
			</header>

			<main className={classes.main}>
				<Suspense fallback={<LoadingMealsPage />}>
					<Meals />
				</Suspense>
			</main>
		</>
	);
};

export default MealsPage;
