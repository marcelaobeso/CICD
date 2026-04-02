import { useState } from "react";

function DefinitionSection({ title, description }) {
  const [showDefinition, setShowDefinition] = useState(false);
  return (
    <div id="docs">
      <button
        className="counter"
        onClick={() => setShowDefinition(!showDefinition)}
      >
        {title}
      </button>
      {showDefinition && <p>{description}</p>}
    </div>
  );
}

export default DefinitionSection;
