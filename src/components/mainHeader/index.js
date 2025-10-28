import Image from 'next/image';
import Link from 'next/link';

import Navigation from '../navigation';

import MainHeaderBackground from './main-header-background';

import classes from './main-header.module.css';

import logoImg from '@/assets/logo.png';

const MainHeader = () => {
	return (
		<>
			<MainHeaderBackground />
			<header className={classes.header}>
				<Link href="/" className={classes.logo}>
					<Image
						src={logoImg}
						alt="A plate with food on it"
						loading="eager"
						priority
					/>
					NextLevel Food
				</Link>
				<Navigation />
			</header>
		</>
	);
};

export default MainHeader;
