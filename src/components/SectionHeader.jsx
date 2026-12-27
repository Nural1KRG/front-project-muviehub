// Задание 10. align — "left" | "center"
function SectionHeader({ title, subtitle, align = "left" }) {
  return (
    <div className="section-header" style={{ textAlign: align }}>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}
export default SectionHeader;
