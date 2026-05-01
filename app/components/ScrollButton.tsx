"use client";

const ScrollButton = () => {
  return (
    <button
      onClick={() =>
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
      className="mt-4 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 block"
    >
      Retour en haut
    </button>
  );
};

export default ScrollButton;