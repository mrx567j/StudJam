import { useSearchParams } from "react-router-dom";

function FilePreview() {

    const [searchParams] = useSearchParams();

    const url = searchParams.get("url");
    const type = searchParams.get("type");
    
    console.log("file url",url);
    console.log('file type' , type);

    return (
        <div>
            {type === "application/pdf" && (
                <iframe
                    src={url}
                    width="100%"
                    height="700px"
                    title="PDF Preview"
                />
            )}
        </div>
    );
}

export default FilePreview;