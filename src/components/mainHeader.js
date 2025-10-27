import Image from "next/image";
import Link from "next/link";

import logoImg from "@/assets/logo.png";

import classes from "./mainHeader.module.css";

const MainHeader = () => {
	return (
		<header className={classes.header}>
			<Link href="/" className={classes.logo}>
				<Image src={logoImg} alt="A plate with food on it" loading="eager" />
        NextLevel Food
			</Link>

			<nav className={classes.nav}>
				<ul>
					<li>
						<Link href="/meals">Browse Meals</Link>
					</li>
					<li>
						<Link href="/about">About</Link>
					</li>
					<li>
						<Link href="/community">Foodies community</Link>
					</li>
				</ul>
			</nav>
		</header>
	);
};

export default MainHeader;
