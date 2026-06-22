import useCart from '../hooks/usecart';

const Header = () => {
  const { cart } = useCart();
  const cartCount = Object.values(cart).reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-4 lg:flex-nowrap lg:px-8">
      <div className="text-5xl font-bold text-yellow-400">blinkit</div>

      <div className="min-w-52">
        <h3 className="text-2xl font-bold">Delivery in 8 minutes</h3>
        <p className="text-sm text-gray-600">V3RF+CQJ, Uttardhona, Uttar Pradesh v</p>
      </div>

      <div className="order-last w-full lg:order-none lg:mx-4 lg:flex-1">
        <input
          type="text"
          placeholder='Search "chocolate"'
          className="w-full rounded-xl border border-gray-300 px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <button className="text-xl font-medium hover:text-green-600" type="button">
        Login
      </button>

      <button className="flex items-center gap-2 rounded-xl bg-green-200 px-6 py-3 font-semibold text-black" type="button">
        My Cart{cartCount > 0 ? ` (${cartCount})` : ''}
      </button>
    </header>
  );
};

export default Header;
