import Link from "next/link";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
  h1: ({ children }) => <h3 className="font-semibold">{children}</h3>,
  h2: ({ children }) => <h3 className="font-semibold">{children}</h3>,
  h3: ({ children }) => <h3 className="font-semibold">{children}</h3>,
  ul: ({ children }) => <ul className="list-disc space-y-1 pl-5">{children}</ul>,
  ol: ({ children }) => (
    <ol className="list-decimal space-y-1 pl-5">{children}</ol>
  ),
  // only links inside this site are clickable
  a: ({ children, href }) =>
    href?.startsWith("/") && !href.startsWith("//") ? (
      <Link href={href} className="font-medium text-primary underline">
        {children}
      </Link>
    ) : (
      <span>{children}</span>
    ),
  img: () => null,
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table className="table table-sm">{children}</table>
    </div>
  ),
};

function ChatMarkdown({ content }: { content: string }) {
  return (
    <div className="space-y-2.5">
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </Markdown>
    </div>
  );
}

export default ChatMarkdown;
