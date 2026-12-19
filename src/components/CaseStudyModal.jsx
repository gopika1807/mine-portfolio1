import { useEffect } from "react";
import { X } from "lucide-react";

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;
  const { caseStudy } = project;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close case study">
          <X size={18} />
        </button>

        <span className="modal-eyebrow">{caseStudy.eyebrow}</span>
        <h3 className="modal-title" id="modalTitle">
          {caseStudy.title}
        </h3>
        <p className="modal-lead">{caseStudy.lead}</p>

        <div className="modal-section">
          <h4>Project Context</h4>
          <p>{caseStudy.overview}</p>
        </div>

        <div className="modal-section">
          <h4>Key Contributions &amp; Focus</h4>
          <ul>
            {caseStudy.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Interview Relevance</h4>
          <p>{caseStudy.interviewTakeaway}</p>
        </div>
      </div>
    </div>
  );
}

