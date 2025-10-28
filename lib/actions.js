'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { saveMeal } from './meals';

const isInvalidEmail = (email) => {
	return !email || !email.includes('@');
};

const isInvalidText = (text) => {
	return !text || text.trim() === '';
};

export const shareMeal = async (prevState, formData) => {
	const meal = {
		title: formData.get('title'),
		summary: formData.get('summary'),
		instructions: formData.get('instructions'),
		image: formData.get('image'),
		creator: formData.get('name'),
		creator_email: formData.get('email'),
	};

	if (
		isInvalidEmail(meal.creator_email) ||
		isInvalidText(meal.creator) ||
		isInvalidText(meal.summary) ||
		isInvalidText(meal.instructions) ||
		isInvalidText(meal.title) ||
		!meal.image ||
		meal.image.size === 0
	) {
		return {
			message: 'Invalid input value',
		};
	}

	await saveMeal(meal);

	revalidatePath('/meals');

	redirect('/meals');
};
