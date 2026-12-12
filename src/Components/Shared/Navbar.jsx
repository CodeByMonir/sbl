"use client";

import { useState } from "react";
import Link from "next/link";
import {
	Search,
	Heart,
	UserRound,
	ShoppingCart,
	Menu,
	X,
	ChevronRight,
	ShoppingBag,
} from "lucide-react";

const navigation = [
	{ name: "Home", href: "/" },
	{ name: "Shop", href: "/shop" },
	{ name: "Categories", href: "/categories" },
	{ name: "Offers", href: "/offers" },
	{ name: "Contact", href: "/contact" },
];

export default function Navbar() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [searchOpen, setSearchOpen] = useState(false);

	const closeMenu = () => setMenuOpen(false);

	return (
		<header className="sticky top-0 z-50 w-full border-b border-[#E5D6C5] bg-[#F8F3EA]/95 backdrop-blur-md">
			{/* Main navbar */}
			<nav
				aria-label="Main navigation"
				className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-16"
			>
				{/* Logo */}
				<Link
					href="/"
					onClick={closeMenu}
					className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6621F]"
				>
					<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2D1810] text-white">
						<ShoppingBag size={25} strokeWidth={1.8} />
					</div>

					<div>
						<span className="block text-xl font-bold tracking-tight text-[#2D1810]">
							Demo <span className="text-[#C6621F]">Mart</span>
						</span>

						<span className="block text-[10px] font-medium tracking-[0.16em] text-[#967A65]">
							YOUR EVERYDAY SHOPPING MALL
						</span>
					</div>
				</Link>

				{/* Desktop navigation */}
				<div className="hidden items-center gap-6 lg:flex">
					{navigation.map((item) => (
						<Link
							key={item.name}
							href={item.href}
							className="relative whitespace-nowrap py-2 text-sm font-medium text-[#765F50] transition-colors duration-200 hover:text-[#C6621F] focus-visible:rounded-sm focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#C6621F]"
						>
							{item.name}
						</Link>
					))}
				</div>

				{/* Desktop actions */}
				<div className="hidden items-center gap-4 md:flex">
					<button
						type="button"
						onClick={() => setSearchOpen(!searchOpen)}
						aria-label="Toggle search"
						aria-expanded={searchOpen}
						aria-controls="navbar-search"
						className="rounded-lg p-2 text-[#2D1810] transition-colors hover:bg-[#EFE3D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6621F]"
					>
						<Search size={21} strokeWidth={1.8} />
					</button>

					<Link
						href="/wishlist"
						aria-label="Wishlist"
						className="rounded-lg p-2 text-[#2D1810] transition-colors hover:bg-[#EFE3D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6621F]"
					>
						<Heart size={21} strokeWidth={1.8} />
					</Link>

					<Link
						href="/account"
						aria-label="My account"
						className="rounded-lg p-2 text-[#2D1810] transition-colors hover:bg-[#EFE3D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6621F]"
					>
						<UserRound size={21} strokeWidth={1.8} />
					</Link>

					<Link
						href="/cart"
						aria-label="Shopping cart"
						className="relative rounded-lg bg-[#2D1810] p-2.5 text-white transition-colors hover:bg-[#493025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6621F]"
					>
						<ShoppingCart size={21} strokeWidth={1.8} />

						<span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C6621F] px-1 text-[9px] font-bold text-white">
							0
						</span>
					</Link>
				</div>

				{/* Mobile actions */}
				<div className="flex items-center gap-2 md:hidden">
					<button
						type="button"
						onClick={() => {
							setSearchOpen(!searchOpen);
							setMenuOpen(false);
						}}
						aria-label="Toggle search"
						aria-expanded={searchOpen}
						className="rounded-lg p-2 text-[#2D1810] hover:bg-[#EFE3D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6621F]"
					>
						<Search size={21} strokeWidth={1.8} />
					</button>

					<Link
						href="/cart"
						aria-label="Shopping cart"
						className="relative rounded-lg p-2 text-[#2D1810] hover:bg-[#EFE3D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6621F]"
					>
						<ShoppingCart size={21} strokeWidth={1.8} />

						<span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C6621F] px-1 text-[9px] font-bold text-white">
							0
						</span>
					</Link>

					<button
						type="button"
						onClick={() => {
							setMenuOpen(!menuOpen);
							setSearchOpen(false);
						}}
						aria-label={
							menuOpen
								? "Close navigation menu"
								: "Open navigation menu"
						}
						aria-expanded={menuOpen}
						aria-controls="mobile-navigation"
						className="rounded-lg p-2 text-[#2D1810] hover:bg-[#EFE3D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6621F]"
					>
						{menuOpen ? (
							<X size={25} strokeWidth={1.8} />
						) : (
							<Menu size={25} strokeWidth={1.8} />
						)}
					</button>
				</div>
			</nav>

			{/* Search panel */}
			{searchOpen && (
				<div
					id="navbar-search"
					className="border-t border-[#E5D6C5] bg-[#F8F3EA] px-5 py-4"
				>
					<form
						action="/search"
						method="GET"
						className="mx-auto flex max-w-3xl gap-2"
					>
						<input
							type="search"
							name="q"
							autoFocus
							placeholder="Search products, brands, categories..."
							aria-label="Search products, brands and categories"
							className="min-w-0 flex-1 rounded-lg border border-[#D9C5AC] bg-white px-4 py-3 text-sm text-[#2D1810] outline-none placeholder:text-[#967A65] focus-visible:ring-2 focus-visible:ring-[#C6621F]"
						/>

						<button
							type="submit"
							className="rounded-lg bg-[#C6621F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A94D16] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D1810]"
						>
							Search
						</button>
					</form>
				</div>
			)}

			{/* Mobile navigation */}
			{menuOpen && (
				<div
					id="mobile-navigation"
					className="border-t border-[#E5D6C5] bg-[#F8F3EA] px-5 py-5 shadow-lg md:hidden"
				>
					<div className="flex flex-col gap-1">
						{navigation.map((item) => (
							<Link
								key={item.name}
								href={item.href}
								onClick={closeMenu}
								className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold text-[#2D1810] transition-colors hover:bg-[#EFE3D5] hover:text-[#C6621F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C6621F]"
							>
								{item.name}
								<ChevronRight size={17} strokeWidth={1.8} />
							</Link>
						))}
					</div>

					<div className="my-4 border-t border-[#E5D6C5]" />

					<div className="grid grid-cols-2 gap-3">
						<Link
							href="/wishlist"
							onClick={closeMenu}
							className="flex items-center justify-center gap-2 rounded-lg border border-[#D9C5AC] py-3 text-sm font-medium text-[#2D1810] hover:bg-[#EFE3D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6621F]"
						>
							<Heart size={18} strokeWidth={1.8} />
							Wishlist
						</Link>

						<Link
							href="/account"
							onClick={closeMenu}
							className="flex items-center justify-center gap-2 rounded-lg border border-[#D9C5AC] py-3 text-sm font-medium text-[#2D1810] hover:bg-[#EFE3D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6621F]"
						>
							<UserRound size={18} strokeWidth={1.8} />
							My Account
						</Link>
					</div>

					<Link
						href="/cart"
						onClick={closeMenu}
						className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#2D1810] py-3.5 text-sm font-semibold text-white hover:bg-[#493025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6621F]"
					>
						<ShoppingCart size={18} strokeWidth={1.8} />
						View Shopping Cart
					</Link>
				</div>
			)}
		</header>
	);
}
