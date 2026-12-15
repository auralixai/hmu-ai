export function OgCard() {
  return (
    <div
      style={{
        background: "#0a0a0a",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "80px",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-120px",
          left: "-80px",
          width: "640px",
          height: "640px",
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.28) 0%, rgba(0,0,0,0) 70%)",
        }}
      />
      <div
        style={{
          fontSize: "28px",
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "#60a5fa",
          marginBottom: "24px",
        }}
      >
        Houston
      </div>
      <div
        style={{
          fontSize: "76px",
          fontWeight: 700,
          color: "white",
          letterSpacing: "-0.04em",
          lineHeight: 1.05,
          marginBottom: "28px",
        }}
      >
        hmu.ai
      </div>
      <div
        style={{
          fontSize: "36px",
          color: "#e5e7eb",
          lineHeight: 1.3,
          maxWidth: "900px",
        }}
      >
        Automate, streamline, and strategize.
      </div>
      <div
        style={{
          fontSize: "24px",
          color: "#94a3b8",
          marginTop: "18px",
        }}
      >
        Core Deployment $3,000/month. Fractional Revenue Architect $7,500/month.
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "0",
          left: "0",
          right: "0",
          height: "8px",
          background: "#3b82f6",
        }}
      />
    </div>
  );
}
