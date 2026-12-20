import React,{useState} from 'react'

export default function Textform(props) {
    const [text, setText] = useState("");

    const handleUpClick = () => {
        setText(text.toUpperCase());
        props.showAlert("Converted to Uppercase", "success");
    };
    const handleLowClick = () => {
        setText(text.toLowerCase());
        props.showAlert("Converted to Lowercase", "success");
    }
    const handleCopyClick = () => {
        navigator.clipboard.writeText(text);
        props.showAlert("Text copied to clipboard", "success");
    }
    const handleClearText = () => {
        setText("");
        props.showAlert("Text cleared successfully", "success");
    }
    const handleRemoveExtraSpaces = () => {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
        props.showAlert("Extra spaces removed successfully", "success");
    }
  return (
    <div className="container my-3">
        <h1>Enter the text to analyze below</h1>
        <div className="mb-3">
            <textarea className="form-control" id="exampleFormControlTextarea1" rows="8" value={text} onChange={(e) => setText(e.target.value)}></textarea>
        </div>
        <button type="button" disabled ={text.length === 0} className="btn btn-primary my-1 ms-2" onClick={handleLowClick}>Convert to Lowercase</button>
        <button type="button" disabled ={text.length === 0} className="btn btn-primary my-1 ms-2" onClick={handleUpClick}>Convert to Uppercase</button>
        <button type="button" disabled ={text.length === 0} className="btn btn-primary my-1 ms-2" onClick={handleClearText}>Clear Text</button>
        <button type="button" disabled ={text.length === 0} className="btn btn-primary my-1 ms-2" onClick={handleCopyClick}>Copy text</button>
        <button type="button" disabled ={text.length === 0} className="btn btn-primary my-1 ms-2" onClick={handleRemoveExtraSpaces}>Remove Extra Spaces</button>
        <h1 className="my-3">Your text summary</h1>
        <p>{text.trim().split(/\s+/).filter((element) => element !== "").length} words and {text.trim().length} characters</p>
        <p>{0.008 * text.trim().split(/\s+/).length} Minutes read</p>
        <h2>Preview</h2>
        <p>{text.length === 0 ? "Enter some text to preview" : text}</p>
    </div>
  )
}
