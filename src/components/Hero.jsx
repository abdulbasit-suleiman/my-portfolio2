import './Hero.css'

function Hero() {
    return(
        <section className="hero" id='hero'>
                <div className="hero_container">

                    <div className="hero_content">
                        <p className="hero_greeting">Hello, I'm</p>
                        <h1 className="hero_name"> </h1>
                        <h2 className="hero_title"></h2>
                        <p className="hero_bio"></p>

                        <div className="hero_buttons">
                            <a href="#contact" className='btn btn--primary'> contact Me</a>
                            <a href="#cv" className="btn btn--outline"> Download Cv</a>
                        </div>
                    </div>
                    <div className="hero_image">
                        <div className="hero_avatar">
                        <span className="hero__avatar-icon">👤</span>
                        </div>
                    </div>

                </div>
        </section>
    )
}
export default Hero