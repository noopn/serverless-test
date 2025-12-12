import { useRef } from "react";
import "./App.css";

function App() {
  const inputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const upload = async () => {
    const file = inputRef.current?.files?.[0];
    if (!file) return;
    const { url, fileId } = await fetch(
      `https://3kjjldgl3a.execute-api.ap-southeast-1.amazonaws.com/dev/api/s3/presign/${file.name}`,
      {
        mode: "cors",
        method: "GET",
      }
    ).then((res) => res.json());
    console.log(url, fileId);
    const response = await fetch(url, {
      method: "PUT",
      body: file,
    }).then((res) => res.text());

    const { downloadUrl } = await fetch(
      `https://3kjjldgl3a.execute-api.ap-southeast-1.amazonaws.com/dev/api/s3/presigndownload/${fileId}`
    ).then((res) => res.json());

    if (imgRef.current) {
      imgRef.current.src = downloadUrl;
    }
    console.log(response);
  };
  return (
    <div>
      <img ref={imgRef} />
      <input type="file" ref={inputRef} />
      <button onClick={upload}>上传</button>
    </div>
  );
}

export default App;
