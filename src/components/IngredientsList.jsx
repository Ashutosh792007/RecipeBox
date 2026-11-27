function IngredientList({ ingredients, limit = 3 }) {
  const shown = ingredients.slice(0, limit);
  const hiddenCount = ingredients.length - shown.length;

  return (
    <div className="ingredients">
      <ul className="ingredients-preview">
        {shown.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {hiddenCount > 0 && <p className="more">+{hiddenCount} more</p>}
    </div>
  );
}

export default IngredientList;
