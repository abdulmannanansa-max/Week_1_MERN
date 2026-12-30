
function Header({ title, links }) {
    return (
        <header className="header">
            <h2>{title}</h2>

            <nav>
                {links.map((link, index) => (
                    <a href={link.url} key={index}>
                        {link.name}
                    </a>
                ))}
            </nav>
        </header>
    );
}

export default Header;
