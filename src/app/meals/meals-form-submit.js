'use client';

import { useFormStatus } from 'react-dom';

const MealsFormSubmit = () => {
	const { pending } = useFormStatus();
	return <button type="submit">{pending ? 'Submitting...' : 'Submit'}</button>;
};

export default MealsFormSubmit;
