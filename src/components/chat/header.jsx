import { Link } from "react-router-dom"

const Header = ({user, room}) => {
  return (
    <header className="flex justify-between items-centerp p-5 border border-gray-200 shadow-lg">
<p>{user?.displayName}</p>
<p className="font-semibold" >{room}</p>

<Link to="/" className="btn">
farklı Oda

</Link>
    </header>
  );
};

export default Header;