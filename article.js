async function loadArticle() {
    const params = new URLSearchParams(location.search);
    const id = params.get("id");

    const response = await fetch("articles.json", {cache: "no-store"});
    const data = await response.json();

    const article = data.articles.find(
        item => String(item.id) === id
    );
    
    if (!article) {
        document.getElementById("article-title").textContent =
            "記事が見つかりません";
        return;
    }

    document.getElementById("article-title").textContent = article.title;
    document.getElementById("article-date").textContent = article.category + " | " + article.date;
    document.getElementById("article-body").textContent = article.body;

    document.title = article.title + " - My Blog";
}

loadArticle().catch(error => console.error(error));