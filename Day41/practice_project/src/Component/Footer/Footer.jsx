import './Footer.css'
function Footer() {

  const name = "John Doe";

    return (
        <footer className='footer-section'>
            <p>&copy; {new Date().getFullYear()} {name}. All rights reserved.</p>
        </footer>
    );
}

export default Footer;