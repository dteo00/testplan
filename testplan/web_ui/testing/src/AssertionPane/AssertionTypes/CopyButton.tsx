import CopyToClipboard from "react-copy-html-to-clipboard";
import OutlineButton from "../../Common/OutlineButton";

/**
 * Component that renders the buttons of copy html to clipboard.
 */
function CopyButton({ value }: { value: string }) {
  return (
    <CopyToClipboard text={value} options={{ asHtml: true }}>
      <OutlineButton>Copy</OutlineButton>
    </CopyToClipboard>
  );
}

export default CopyButton;
