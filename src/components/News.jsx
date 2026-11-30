

function News() {

    const newsArticles = [
        {
            id: 1,
            title: "Hydrogen VS Electric Cars",
            description: "Will hydrogen-fueled cars ever catch up to EVs?"
        },

        {
            id: 2,
            title: "The Downsides of AI Artistry",
            description: "What are the possible adverse effects of on-demand AI image generation?"
        },

        {
            id: 3,
            title: "Is VC Funding Drying Up?",
            description: "Private funding by VC firms is down 50% YOY. We take a look at what that means."
        }
    ];

    return (
        <section className="news">
            <h2>New</h2>

            {newsArticles.map((article) => (
                <article className="news-article" key={article.id}>
                    <h3>{article.title}</h3>
                    <p>{article.description}</p>
                </article>
            ))}
        </section>
    )
}

export default News