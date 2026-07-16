import logoImg from "../assets/logo.jpg";
export default function Header({ setModal, cartLen }) {
  return (
    <header id="main-header">
      <div id="title">
        <img src={logoImg} alt="A resturant" />
        <h1>Food Ordering</h1>
      </div>
      <nav>
        <button className="text-button" onClick={() => setModal("cart")}>
          Cart({cartLen})
        </button>
      </nav>
    </header>
  );
}
