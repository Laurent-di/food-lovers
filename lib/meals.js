import sql from 'better-sqlite3';
import fs from 'node:fs';
import slugify from 'slugify';
import xss from 'xss';

const db = sql('meals.db');

export async function getAllMeals() {
	await new Promise((resolve) => setTimeout(resolve, 5000));
	const stmt = db.prepare('SELECT * FROM meals');
	return stmt.all();
}

export async function getMealBySlug(slug) {
	const stmt = db.prepare('SELECT * FROM meals WHERE slug = ?');
	return stmt.get(slug);
}

export async function saveMeal(meal) {
	const finalFormData = { ...meal };
	const slug = slugify(meal.title, { lower: true });
	const instruction = xss(meal.instructions);

	const extension = meal.image.name.split('.').pop();
	const id = Math.floor(Math.random() * 100).toString();
	const fileName = `${slug}.${extension}`;

	const stream = fs.createWriteStream(`public/images/${fileName}`);
	const bufferedImage = await meal.image.arrayBuffer();

	stream.write(Buffer.from(bufferedImage), (error) => {
		if (error) {
			throw new Error('Saving image failed !');
		}

		finalFormData.image = `/images/${fileName}`;
		finalFormData.slug = slug;
		finalFormData.instructions = instruction;

		db.prepare(
			`
			INSERT INTO meals
				(title, summary, instructions, creator, creator_email, image, slug)
			VALUES (
				@title,
				@summary,
				@instructions,
				@creator,
				@creator_email,
				@image,
				@slug
			)
		`
		).run(finalFormData);
	});
}
