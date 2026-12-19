function NavBar(){
    return (
        <nav>
        <h1> Hamro Naksha </h1>
        <input type="search" placeholder="Search"/>
        <button
            type="button"
            className="bg-red-500 text-white w-32 h-10 rounded-lg
             hover:bg-red-600
             active:bg-red-800
             active:scale-95
             transition duration-150"
        >
        Test
        </button>
        </nav>
    );
}

export default NavBar;