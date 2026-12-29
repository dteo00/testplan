import OutlineButton from "../../Common/OutlineButton";

/**
 * Copy HTML with its formatting.
 */
const copyHtml = (html: string) => {
  const content = document.createElement("div");
  content.innerHTML = html;
  content.style.position = "fixed";
  content.style.right = "-9999px";
  content.style.fontSize = "12pt";
  document.body.append(content);

  const selection = document.getSelection();
  selection?.selectAllChildren(content);
  document.execCommand("copy");
  selection?.removeAllRanges();
  content.remove();
};

/**
 * Copy button component.
 */
function CopyButton({ value }: { value: string }) {
  return <OutlineButton onClick={() => copyHtml(value)}>Copy</OutlineButton>;
}

export default CopyButton;
