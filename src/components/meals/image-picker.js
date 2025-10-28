'use client';

import { useEffect, useRef, useState } from 'react';

import Image from 'next/image';

import classes from './image-picker.module.css';

const ImagePicker = ({ label, name }) => {
	const [pickedImage, setPickedImage] = useState();

	const imageInputRef = useRef();

	const triggerInput = () => {
		imageInputRef.current.click();
	};

	const loadImage = ({ target }) => {
		const file = target.files[0];

		if (!file) {
			setPickedImage(null);
			return;
		}

		const fileReader = new FileReader();
		fileReader.onload = (url) => {
			setPickedImage(fileReader.result);
		};

		fileReader.readAsDataURL(file);
	};

	useEffect(() => {
		return () => {
			setPickedImage(null);
		};
	}, []);

	return (
		<div className={classes.picker}>
			<label htmlFor={name}>{label}</label>
			<div className={classes.controls}>
				<div className={classes.preview}>
					{!pickedImage ? (
						<p>no image picked yet.</p>
					) : (
						<Image src={pickedImage} alt="Selected image" fill />
					)}
				</div>
				<input
					className={classes.input}
					type="file"
					id={name}
					accept="image/png, image/jpeg"
					name={name}
					ref={imageInputRef}
					onChange={loadImage}
					required
				/>
				<button className={classes.button} type="button" onClick={triggerInput}>
					Pick an image
				</button>
			</div>
		</div>
	);
};

export default ImagePicker;
