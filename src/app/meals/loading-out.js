import classes from './loading.module.css';

const LoadingMealsPage = () => {
	return (
		<div className={classes.loading}>
			<p>Loading meals, please wait...</p>
		</div>
	);
};

export default LoadingMealsPage;
