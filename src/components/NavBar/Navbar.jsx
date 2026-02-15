import React from 'react';

const Navbar = () => {
    return (
        <div className=" bg-base-100 shadow-sm  px-7">
            <div className='navbar max-w-[1400px] mx-auto'>
                <div className="flex-1">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li>Home</li>
                            <li>FAQ</li>
                            <li>Changelog</li>
                            <li>Blog</li>
                            <li>Download</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <a className="btn btn-ghost text-sm sm:text-xl">CS — Ticket System</a>
                </div>

                <div className='flex gap-x-8 items-center'>
                    <div className="hidden lg:flex list-none items-center">
                        <ul className="menu menu-horizontal px-1 flex gap-x-8">
                            <li>Home</li>
                            <li>FAQ</li>
                            <li>Changelog</li>
                            <li>Blog</li>
                            <li>Download</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <div class="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-4 py-2 rounded-lg btn">
                        + New Ticket
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;