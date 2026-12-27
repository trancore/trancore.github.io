import { Link } from "@tanstack/react-router";

import type { To } from "~/types/route";
import { cn } from "~/utils/cn";
import type { ReactNode } from "react";

type Props = {
  /** タイトル */
  title: string;
  /** 内部リンク先 */
  href?: To;
  /** 子要素 */
  children: ReactNode;
};

export default function Section({ title, href, children }: Props) {
  return (
    <>
      <div
        className={cn(
          "flex flex-col gap-2 md:flex-row md:items-center md:justify-between",
        )}
      >
        <h2 className={cn("font-bold text-2xl")}>{title}</h2>
        {href && (
          <Link
            to={href}
            className={cn("font-bold text-blue-500 hover:underline")}
          >
            もっと見る ＞＞
          </Link>
        )}
      </div>
      <div className={cn("pt-4 pb-10")}>{children}</div>
    </>
  );
}
