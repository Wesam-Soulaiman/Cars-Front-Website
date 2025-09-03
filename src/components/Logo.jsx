import logo from "../assets/logo1.png";

export default function Logo() {
  return (
    <header className="flex items-center">
      <img src={logo} alt="Wasem Auto Logo" className="h-15 w-25" />
    </header>
  );
}
