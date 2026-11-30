import mobileImage from "../assets/images/image-web-3-mobile.jpg"
import desktopImage from '../assets/images/image-web-3-desktop.jpg'

function Hero() {



    return (
        <section className="hero">
            <picture>
                <source
                    media="(min-width: 768px)"
                    srcSet={desktopImage}
                />

                <img
                    src={mobileImage}
                    alt="Colorful abstract geometric blocks"
                    className="hero-image"
                />
            </picture>
            <h1 className="hero-title">The Bright Future of Web 3.0?</h1>
            <div className="hero-content">
                <p>We dive into the next evolution of the web that claims to put the power of the platforms back into the hands of the people. But is it really fulfilling its promise?</p>
                <a href="#" className="read-more">READ MORE</a>
            </div>
        </section>
    )
}

export default Hero