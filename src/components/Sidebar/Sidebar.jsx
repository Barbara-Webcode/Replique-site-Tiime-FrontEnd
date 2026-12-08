import "./sidebar.css";
import menuItems from "./menuItems";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  // Sections ouverte au départ:
  const [openSections, setOpenSection] = useState(["Facturation", "Dépenses"]);
  // Gérer le click sur le parent
  const handleParentClick = (item) => {
    // la section est ouverte quand elle est dans la tableau du state
    const isOpen = openSections.includes(item.label);

    //  Est-ce que la section est ouverte ?
    if (isOpen) {
      // si Oui -> on la ferme ( = on l'enleve du tableau) et on reste sur la page
      setOpenSection(openSections.filter((label) => label !== item.label));
    } else {
      // si Non -> on l'ouvre (= on l'ajoute au tableau) et on va sur son 1er enfant
      setOpenSection((prev) => [...prev, item.label]);
      navigate(item.children[0].to);
    }
  };
  return (
    <aside className="sidebar">
      <nav>
        {menuItems.map((item) => {
          // Calculé pour CHAQUE section, à chaque tour du map
          const isOpen = openSections.includes(item.label);
          return (
            <section className="menu" key={item.label}>
              {/* Liens parents */}
              <button
                onClick={() => {
                  handleParentClick(item);
                }}>
                {item.label}
              </button>

              {isOpen && (
                <ul>
                  {item.children.map((child) => {
                    // Liens enfants
                    return (
                      <li key={child.label}>
                        <NavLink to={child.to}>{child.label}</NavLink>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
