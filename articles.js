async function loadArticles(){
    const response = await fetch("articles.json", {cache: "no-store"});

    if (!response.ok){
        throw new Error("読み込み失敗");
    }

    const data = await response.json();
    const articles = data.articles;

const list = document.querySelector(".article-list");

if (list) {
    const category = list.dataset.category;

    for (const article of articles) {
        if (category && article.category !== category) {
            continue;
        }

        const li = document.createElement("li");

        const icon = document.createElement("span");
        icon.className = "article-icon";
        icon.textContent = article.icon;

        const info = document.createElement("div");
        info.className = "article-info";

        const title = document.createElement("span");

        if (article.url) {
            const link = document.createElement("a");
            link.href = article.url;
            link.textContent = article.title;
            title.append(link);
        } else {
            title.textContent = article.title;  
        }
        
        const date = document.createElement("p");
        date.textContent = article.category + "|" + article.date;
        info.append(title, date);
        li.append(icon, info);
        list.append(li);
        }
    }
}

loadArticles().catch(error => console.error(error));