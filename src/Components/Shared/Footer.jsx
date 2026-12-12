import Link from "next/link";
import { ShoppingBag, Mail, Phone, MapPin, Heart } from "lucide-react";

import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

const quickLinks = [
	{ name: "Home", href: "/" },
	{ name: "Shop All Products", href: "/shop" },
	{ name: "Categories", href: "/categories" },
	{ name: "Special Offers", href: "/offers" },
	{ name: "My Account", href: "/account" },
	{ name: "My Wishlist", href: "/wishlist" },
];

const supportLinks = [
	{ name: "Contact Us", href: "/contact" },
	{ name: "FAQs", href: "/faq" },
	{ name: "Shipping Information", href: "/shipping" },
	{ name: "Return & Refund Policy", href: "/returns" },
	{ name: "Privacy Policy", href: "/privacy-policy" },
	{ name: "Terms & Conditions", href: "/terms" },
];

const socialLinks = [
	{
		name: "Facebook",
		href: "https://facebook.com",
		icon: FaFacebookF,
	},
	{
		name: "Instagram",
		href: "https://instagram.com",
		icon: FaInstagram,
	},
	{
		name: "X",
		href: "https://x.com",
		icon: FaXTwitter,
	},
];

export default function Footer() {
	return (
		<footer className="border-t border-[#E5D6C5] bg-[#F8F3EA]">
			{/* Main Footer */}
			<div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-16 lg:py-16">
				<div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
					{/* Brand Information */}
					<div>
						<Link
							href="/"
							className="inline-flex items-center gap-2.5"
						>
							<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2D1810] text-white">
								<ShoppingBag size={25} strokeWidth={1.8} />
							</div>

							<div>
								<span className="block text-xl font-bold tracking-tight text-[#2D1810]">
									Demo{" "}
									<span className="text-[#C6621F]">Mart</span>
								</span>

								<span className="block text-[10px] font-medium tracking-[0.16em] text-[#967A65]">
									YOUR EVERYDAY SHOPPING MALL
								</span>
							</div>
						</Link>

						<p className="mt-5 max-w-xs text-sm leading-7 text-[#765F50]">
							Discover everything you need at Demo Mart. Explore
							multiple categories, find your favorite products,
							and enjoy a convenient shopping experience all in
							one place.
						</p>

						{/* Social Links */}
						<div className="mt-6 flex items-center gap-3">
							{socialLinks.map((social) => {
								const Icon = social.icon;

								return (
									<a
										key={social.name}
										href={social.href}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={social.name}
										className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D9C5AC] text-[#2D1810] transition-all duration-200 hover:border-[#C6621F] hover:bg-[#C6621F] hover:text-white"
									>
										<Icon size={18} />
									</a>
								);
							})}
						</div>
					</div>

					{/* Quick Links */}
					<div>
						<h3 className="mb-5 text-base font-bold text-[#2D1810]">
							Explore Demo Mart
						</h3>

						<ul className="space-y-3">
							{quickLinks.map((link) => (
								<li key={link.name}>
									<Link
										href={link.href}
										className="text-sm text-[#765F50] transition-colors hover:text-[#C6621F]"
									>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Customer Support */}
					<div>
						<h3 className="mb-5 text-base font-bold text-[#2D1810]">
							Customer Support
						</h3>

						<ul className="space-y-3">
							{supportLinks.map((link) => (
								<li key={link.name}>
									<Link
										href={link.href}
										className="text-sm text-[#765F50] transition-colors hover:text-[#C6621F]"
									>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Contact Information */}
					<div>
						<h3 className="mb-5 text-base font-bold text-[#2D1810]">
							Get in Touch
						</h3>

						<div className="space-y-4">
							<div className="flex items-start gap-3 text-sm text-[#765F50]">
								<Mail
									size={18}
									className="mt-0.5 shrink-0 text-[#C6621F]"
								/>
								<a
									href="mailto:support@demomart.com"
									className="break-all transition-colors hover:text-[#C6621F]"
								>
									support@demomart.com
								</a>
							</div>

							<div className="flex items-start gap-3 text-sm text-[#765F50]">
								<Phone
									size={18}
									className="mt-0.5 shrink-0 text-[#C6621F]"
								/>
								<a
									href="tel:+8801XXXXXXXXX"
									className="transition-colors hover:text-[#C6621F]"
								>
									+880 1XXXXXXXXX
								</a>
							</div>

							<div className="flex items-start gap-3 text-sm text-[#765F50]">
								<MapPin
									size={18}
									className="mt-0.5 shrink-0 text-[#C6621F]"
								/>
								<span>Dhaka, Bangladesh</span>
							</div>
						</div>

						<div className="mt-7 rounded-xl border border-[#E5D6C5] bg-[#EFE3D5]/60 p-4">
							<h4 className="text-sm font-semibold text-[#2D1810]">
								One Place, Endless Choices.
							</h4>

							<p className="mt-2 text-xs leading-6 text-[#765F50]">
								Explore different categories and find products
								that match your everyday needs.
							</p>

							<Link
								href="/shop"
								className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#C6621F] transition-colors hover:text-[#A94D16]"
							>
								Start Shopping
								<span aria-hidden="true">→</span>
							</Link>
						</div>
					</div>
				</div>
			</div>

			{/* Bottom Footer */}
			<div className="border-t border-[#E5D6C5] bg-[#EFE3D5]/60">
				<div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-5 text-center sm:px-8 md:flex-row lg:px-16">
					<p className="text-xs text-[#765F50]">
						© {new Date().getFullYear()} Demo Mart. All rights
						reserved.
					</p>

					<p className="flex items-center gap-1.5 text-xs text-[#765F50]">
						Made with
						<Heart
							size={13}
							className="fill-[#C6621F] text-[#C6621F]"
						/>
						for smarter shopping.
					</p>

					<div className="flex items-center gap-5 text-xs">
						<Link
							href="/privacy-policy"
							className="text-[#765F50] transition-colors hover:text-[#C6621F]"
						>
							Privacy
						</Link>

						<Link
							href="/terms"
							className="text-[#765F50] transition-colors hover:text-[#C6621F]"
						>
							Terms & Conditions
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
}
