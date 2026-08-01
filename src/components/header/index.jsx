import LogoGithub from '../../assets/github-white-icon.webp'
import './style.css'


export const Header = () => {
    return (

        <header>
            <nav>
                <a href="">Isabela Moreira
                    <img src={LogoGithub} alt="Logo Github" />
                </a>
            </nav>
        </header>
    )
}