'use client';

const ErrorComponent = ({ error }) => {
	return (
		<main className="error">
			<h2>Something went wrong!</h2>
			<p>Unable to load meals. Please try again later.</p>
			<p className="error-message">{error.message}</p>
		</main>
	);
};

export default ErrorComponent;
