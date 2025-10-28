import NavLink from './nav-link';

import classes from './navigation.module.css';

const Navigation = () => {
	return (
		<nav className={classes.nav}>
			<ul>
				<li>
					<NavLink href="/meals">Browse Meals</NavLink>
				</li>
				<li>
					<NavLink href="/about">About</NavLink>
				</li>
				<li>
					<NavLink href="/community">Foodies community</NavLink>
				</li>
			</ul>
		</nav>
	);
};

export default Navigation;
