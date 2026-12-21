async function loadArticle() {
    const params = new URLSearchParams(location.search);
    const id = params.get("id");

    const response = await fetch("articles.json", {cache: "no-store"});
    const data = await response.json();

    const article = data.articles.find(
        item => String(item.id || item.uuid) === id
    );
    
    if (!article) {
        document.getElementById("article-title").textContent =
            "記事が見つかりません";
        return;
    }

    document.getElementById("article-title").textContent = article.title;
    document.getElementById("article-date").textContent = article.category + " | " + article.date;
    document.getElementById("article-body").textContent = article.body;

    const body = document.getElementById("article-body");

    if(typeof window.markdownit ==="function"){
        const md = window.markdownit({
            html: false,
            breaks: true
        });

        body.innerHTML = md.render(article.body || "");
        body.classList.add("markdown-body");

        body.querySelectorAll("img").forEach (img => {
            img.src = img.getAttribute("src").replace(/^\/my-blog\//, "./");
        });
    }

    const image = document.getElementById("article-image");

    if (article.image){
        image.src = article.image.replace(/^\/my-blog\//, "./");
        image.hidden = false;
    }

    document.title = article.title + " - まりものブログ";
}

loadArticle().catch(error => console.error(error));