export default function WireframePreview({ layout }) {
  const canvasWidth = layout?.canvas?.width || 900;
  const canvasHeight = layout?.canvas?.height || 1600;
  const previewWidth = 400;
  const previewHeight = 400;
  const widthRatio = previewWidth / canvasWidth;
  const heightRatio = previewHeight / canvasHeight;

  const elements = Array.isArray(layout?.elements) ? layout.elements : [];

  if (!elements.length) {
    return (
      <div
        style={{
          width: previewWidth,
          height: previewHeight,
          border: "1px solid black",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#666",
          fontSize: "14px",
        }}
      >
        No layout preview available
      </div>
    );
  }

  return (
    <div
      style={{
        position: "relative",
        width: "400px",
        height: "400px",
        border: "1px solid black",
        marginBottom: "20px",
      }}
    >
      {elements.map((element) => {
        const elementLeft = (element.left || 0) * widthRatio;
        const elementTop = (element.top || 0) * heightRatio;
        const elementWidth = (element.width || 0) * widthRatio;
        const elementHeight = (element.height || 0) * heightRatio;

        return (
          <div
            key={element.id}
            style={{
              position: "absolute",
              left: `${elementLeft}px`,
              top: `${elementTop}px`,
              width: `${elementWidth}px`,
              height: `${elementHeight}px`,
              background: element.background || "#e4e4e7",
              borderRadius: element.borderRadius || 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "6px",
              boxSizing: "border-box",
              textAlign: "center",
              color: "#333",
              fontSize: "10px",
              overflow: "hidden",
            }}
          >
            {element.type}
          </div>
        );
      })}
    </div>
  );
}