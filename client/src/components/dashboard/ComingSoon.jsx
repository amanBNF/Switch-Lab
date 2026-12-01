import { Construction } from "lucide-react";

export default function ComingSoon({ title, description }) {
  return (
    <div className="coming-soon">
      <div className="coming-soon-icon">
        <Construction size={30} />
      </div>

      <h2>{title}</h2>

      <p>{description}</p>

      <span>UNDER DEVELOPMENT</span>
    </div>
  );
}