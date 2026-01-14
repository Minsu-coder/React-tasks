import { Link } from "react-router";
import { MENU_ITEMS } from "../constants";
import { cn } from "../utils";

export default function Header(props) {
  return (
    <header className="flex gap-3 mx-auto">
      {MENU_ITEMS.map((item, index) => (
        <li key={index} className="flex items-center gap-2">
          <Link to={item.path} className="flex items-center gap-2 uppercase">
            <item.Icon size={20} />
            <span>{item.label}</span>
          </Link>
        </li>
      ))}
    </header>
  );
}
