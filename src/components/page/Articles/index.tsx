import webArticlesJson from "~/consts/web-articles.json";
import type { Articles } from "~/types/const";
import { cn } from "~/utils/cn";

export default function ArticlesPage() {
  const articles = webArticlesJson.sort((a, b) => {
    return Number(b.No) - Number(a.No);
  }) as Articles;

  return (
    <div className={cn("mx-auto max-w-3xl px-8 pt-2 pb-8")}>
      <ul>
        {articles.map((article) => (
          <li key={article.No} className={cn("wrap-break-word list-disc py-1")}>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={article.url}
              className={cn("text-blue-500 hover:underline")}
            >
              {article.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
