import React, { useState } from 'react'

const links = [
    { label: 'Catálogo', href: '#catalogo' },
    { label: 'Envíos', href: '#envios' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Dudas', href: '#dudas' },
]

export default function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <section className='site-nav flex flex-col w-full fixed top-0 bg-white/75 backdrop-blur-xl z-50 border-b border-primary/10'>
            <header className='w-full max-w-7xl mx-auto py-2 flex justify-between items-center px-4'>
                <img src="/velmon-norte.png" className='h-9 sm:h-11 object-contain' alt="Velas Montenegro" />

                <nav className='hidden md:flex gap-5 items-center font-medium'>
                    {links.map((link) => (
                        <a key={link.label} href={link.href} className='text-primary hover:underline underline-offset-4'>
                            {link.label}
                        </a>
                    ))}
                    <a
                        href='#cotizacion'
                        className='bg-primary text-white px-3 py-1.5 font-medium rounded-sm transition-[background-color,transform] duration-150 ease-out hover:bg-primary/80 motion-safe:active:scale-[0.97]'
                    >
                        Contáctanos
                    </a>
                </nav>

                <button
                    type='button'
                    className='md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 -mr-2 transition-transform duration-150 ease-out motion-safe:active:scale-[0.9]'
                    aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={open}
                    onClick={() => setOpen((prev) => !prev)}
                >
                    <span className={`site-nav-burger block h-0.5 w-6 bg-primary motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-in-out ${open ? 'translate-y-2 rotate-45' : ''}`} />
                    <span className={`site-nav-burger block h-0.5 w-6 bg-primary motion-safe:transition-opacity motion-safe:duration-150 ${open ? 'opacity-0' : ''}`} />
                    <span className={`site-nav-burger block h-0.5 w-6 bg-primary motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-in-out ${open ? '-translate-y-2 -rotate-45' : ''}`} />
                </button>
            </header>

            <div
                className='site-nav-menu md:hidden grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 motion-safe:ease-out'
                style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                inert={!open}
            >
                <nav
                    className={`site-nav-menu-panel flex flex-col gap-1 overflow-hidden px-4 bg-white border-primary/10 font-medium min-h-0 motion-safe:transition-[padding,border-width] motion-safe:duration-300 motion-safe:ease-out ${
                        open ? 'py-3 border-t' : 'py-0 border-t-0'
                    }`}
                >
                    {links.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className='text-primary py-2 hover:underline underline-offset-4'
                            onClick={() => setOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href='#cotizacion'
                        className='bg-primary text-white px-3 py-2 font-medium rounded-sm text-center transition-[background-color,transform] duration-150 ease-out hover:bg-primary/80 motion-safe:active:scale-[0.97] mt-2 mb-1 w-full'
                        onClick={() => setOpen(false)}
                    >
                        Contáctanos
                    </a>
                </nav>
            </div>
        </section>
    )
}
