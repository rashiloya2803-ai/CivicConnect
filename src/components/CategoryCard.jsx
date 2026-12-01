
function CategoryCard({
  icon: Icon,
  label,
  description,
  active,
  onClick,
  isAllIssues,
}) {
  return (
    <button
      type="button"
      className={`category-card ${active ? "active" : ""} ${
        isAllIssues ? "all-issues-card" : ""
      }`}
      onClick={onClick}
    >
      <div className="category-icon">
        <Icon size={30} />
      </div>

      <span className="category-label">{label}</span>

      {description && (
        <p className="category-description">{description}</p>
      )}
    </button>
  );
}

export default CategoryCard;
