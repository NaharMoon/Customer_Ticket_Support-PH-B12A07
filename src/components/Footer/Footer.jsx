import React from 'react';

const Footer = () => {
    return (
        <div className="bg-black text-gray-300 mt-14">
            <div className="mx-auto max-w-[1400px] px-6 py-12">
                {/* Top: 4 columns */}
                <div className="grid gap-8 md:grid-cols-6">
                    {/* Brand + about */}
                    <div className='col-span-2'>
                        <h3 className="text-white text-xl font-semibold">CS — Ticket System</h3>
                        <p className="mt-4 text-sm leading-6 text-gray-400">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
                            Ipsum has been the industry's standard dummy text ever since the 1500s, when an
                            unknown printer took a galley of type and scrambled it to make a type specimen book.
                        </p>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-white font-semibold">Company</h4>
                        <ul className="mt-4 space-y-3 text-sm">
                            <li><a className="hover:text-white" href="#">About Us</a></li>
                            <li><a className="hover:text-white" href="#">Our Mission</a></li>
                            <li><a className="hover:text-white" href="#">Contact Sales</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-semibold">Services</h4>
                        <ul className="mt-4 space-y-3 text-sm">
                            <li><a className="hover:text-white" href="#">Products &amp; Services</a></li>
                            <li><a className="hover:text-white" href="#">Customer Stories</a></li>
                            <li><a className="hover:text-white" href="#">Download Apps</a></li>
                        </ul>
                    </div>

                    {/* Information + Social */}

                    <div>
                        <h4 className="text-white font-semibold">Information</h4>
                        <ul className="mt-4 space-y-3 text-sm">
                            <li><a className="hover:text-white" href="#">Privacy Policy</a></li>
                            <li><a className="hover:text-white" href="#">Terms &amp; Conditions</a></li>
                            <li><a className="hover:text-white" href="#">Join Us</a></li>
                        </ul>

                    </div>
                    <div>
                        <h4 className="text-white font-semibold">Social Links</h4>
                        <ul className="mt-4 space-y-3 text-sm">
                            <li className="flex items-center gap-2">
                                {/* X/Twitter icon */}
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 3H21l-6.56 7.493L22.5 21h-5.59l-4.37-5.31L7.36 21H3.5l7.2-8.232L1.5 3h5.65l3.94 4.86L18.244 3Zm-1.96 16.2h1.626L7.803 4.71H6.09L16.284 19.2Z" /></svg>
                                <a className="hover:text-white" href="#">@CS — Ticket System</a>
                            </li>
                            <li className="flex items-center gap-2">
                                {/* LinkedIn icon */}
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5V21H3.5V8.5h3.44ZM5.22 3a2.07 2.07 0 1 1 0 4.14 2.07 2.07 0 0 1 0-4.14ZM21 21h-3.44v-6.52c0-1.56-.56-2.62-1.95-2.62-1.06 0-1.69.72-1.97 1.42-.1.24-.13.57-.13.91V21H10.1V8.5h3.3v1.71c.44-.68 1.24-1.65 3-1.65 2.19 0 4.6 1.43 4.6 5.27V21Z" /></svg>
                                <a className="hover:text-white" href="#">@CS — Ticket System</a>
                            </li>
                            <li className="flex items-center gap-2">
                                {/* Facebook icon */}
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M13 9h3V6h-3c-1.66 0-3 1.34-3 3v2H7v3h3v7h3v-7h2.6l.4-3H13V9Z" /></svg>
                                <a className="hover:text-white" href="#">@CS — Ticket System</a>
                            </li>
                            <li className="flex items-center gap-2">
                                {/* Mail icon */}
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z" /></svg>
                                <a className="hover:text-white" href="mailto:support@cst.com">support@cst.com</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <hr className="my-8 border-gray-800" />

            {/* Bottom copyright */}
            <p className="text-center text-xs text-gray-400">
                © 2025 CS — Ticket System. All rights reserved.
            </p>
        </div>


    );
};

export default Footer;