'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import classes from './navigation.module.css';

const NavLink = ({ href, children }) => {
	const path = usePathname();
	const isCurrentPage = path.startsWith(href);
	const linkClass = (isActive) =>
		isActive ? `${classes.link} ${classes.active}` : classes.link;

	return (
		<Link href={href} className={linkClass(isCurrentPage)}>
			{children}
		</Link>
	);
};

export default NavLink;
