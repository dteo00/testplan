import React from "react";
import ReactMarkdown, {
  defaultUrlTransform,
  type ExtraProps,
  type UrlTransform,
} from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import rehypeRaw from "rehype-raw";
import SyntacHighlighterSettings from "./SyntaxHighlighterSettings";
import type { AssertionProps } from "../types";

function CodeComponent({
  node,
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<"code"> & ExtraProps) {
  const match = /language-(\w+)/.exec(className || "");
  return match ? (
    <SyntaxHighlighter
      language={match[1]}
      {...props}
      {...SyntacHighlighterSettings}
    >
      {String(children).replace(/\n$/, "")}
    </SyntaxHighlighter>
  ) : (
    <code className={className} {...props}>
      {children}
    </code>
  );
}

/** Allow embedded images and phone links. */
const transformUrl: UrlTransform = (url, _key, node) =>
  node.tagName === "img" || url.startsWith("tel:")
    ? url
    : defaultUrlTransform(url);

export default function MarkdownAssertion(
  props: AssertionProps<{ message: string; escape?: boolean }>
) {
  return (
    <ReactMarkdown
      children={props.assertion.message}
      rehypePlugins={props.assertion.escape ? [] : [rehypeRaw]}
      urlTransform={transformUrl}
      components={{ code: CodeComponent }}
    />
  );
}
