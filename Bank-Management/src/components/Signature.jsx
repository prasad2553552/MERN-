import React, { useRef } from "react";

function Signature({ account, updateAccount }) {

  const canvasRef = useRef(null);
  const drawing = useRef(false);

  const startDrawing = (e) => {
    drawing.current = true;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const rect = canvas.getBoundingClientRect();

    ctx.beginPath();
    ctx.moveTo(
      (e.clientX - rect.left) * (canvas.width / rect.width),
      (e.clientY - rect.top) * (canvas.height / rect.height)
    );
  };

  const draw = (e) => {
    if (!drawing.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const rect = canvas.getBoundingClientRect();

    ctx.lineWidth = 2;
    ctx.lineCap = "round";

    ctx.lineTo(
      (e.clientX - rect.left) * (canvas.width / rect.width),
      (e.clientY - rect.top) * (canvas.height / rect.height)
    );

    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!drawing.current) return;

    drawing.current = false;

    updateAccount(
      "signature",
      canvasRef.current.toDataURL()
    );
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;

    canvas.getContext("2d").clearRect(
      0, 0, canvas.width, canvas.height
    );

    updateAccount("signature", "");
  };

  return (
    <section className="form-section">

      <h2>✍️ 5. Signature</h2>

      <p>Draw Your Signature *</p>

      <canvas
        ref={canvasRef}
        width={500}
        height={150}
        className="signature-canvas"
        onPointerDown={startDrawing}
        onPointerMove={draw}
        onPointerUp={stopDrawing}
        onPointerLeave={stopDrawing}
      />

      <button
        type="button"
        onClick={clearSignature}
        className="clear-btn"
      >
        Clear Signature
      </button>

    </section>
  );
}

export default Signature;