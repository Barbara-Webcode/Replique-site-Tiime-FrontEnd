import "./sidebar.css";
import menuItems from "./menuItems";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      {menuItems.map((item, index) => {
        return (
          <nav key={item + index}>
            <section className="menu">
              <h2>{item.label}</h2>
              {item.children.map((child, index) => {
                return (
                  <ul key={child + index}>
                    <li>{child.label}</li>
                  </ul>
                );
              })}
            </section>
          </nav>
        );
      })}
    </aside>
  );
};

export default Sidebar;
