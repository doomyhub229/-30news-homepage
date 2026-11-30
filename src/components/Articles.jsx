import retroImage from "../assets/images/image-retro-pcs.jpg";
import gamingImage from "../assets/images/image-gaming-growth.jpg";
import laptopImage from "../assets/images/image-top-laptops.jpg";

function Articles() {

    const articles = [
        {
            id: 1,
            number: "01",
            image: retroImage,
            alt: "Retro computers",
            title: "Reviving Retro PCs",
            description: "What happens when old PCs are given modern upgrades?"
        },
        {
            id: 2,
            number: "02",
            image: laptopImage,
            alt: "Laptop keyboard",
            title: "Top 10 Laptops of 2022",
            description: "Our best picks for various needs and budgets."
        },
        {
            id: 3,
            number: "03",
            image: gamingImage,
            alt: "Video game controller",
            title: "The Growth of Gaming",
            description: "How the pandemic has sparked fresh opportunities."
        }
    ];

    return (
        <section className="articles">
            {articles.map((article) => (
                <article className="article-card" key={article.id}>

                    <img
                        src={article.image}
                        alt={article.alt}
                        className="article-image"
                    />

                    <div className="article-content">
                        <span className="article-number">
                            {article.number}
                        </span>

                        <h3>{article.title}</h3>
                        <p>{article.description}</p>
                    </div>

                </article>
            ))}
        </section>
    )
}

export default Articles