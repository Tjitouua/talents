export default function Header() {
    return (
       <header className="w-full min-h-20 bg-white shadow-sm flex justify-between items-center px-25">

            {/* Title Name */}
            <label className="text-2xl font-bold text-blue-800">SalaryMaster</label>

            {/* Navigations */}
            <nav>
                <ul className="flex gap-7">
                    <a className="cursor-pointer text-blue-800 font-bold hover:text-blue-500" href="/">Home</a>
                    <a className="cursor-pointer text-blue-800 font-bold hover:text-blue-500" href="/user">User</a>
                    <a className="cursor-pointer text-blue-800 font-bold hover:text-blue-500" href="/admin">Admin</a>
                </ul>
            </nav>
       </header>
    );
}