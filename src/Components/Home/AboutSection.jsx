import Link from "next/link";
import {
	ShoppingBag,
	BadgeCheck,
	Wallet,
	Layers3,
	Truck,
	Headphones,
	ArrowUpRight,
	Sparkles,
	Search,
	Store,
    ArrowRight,
} from "lucide-react";

const benefits = [
	{
		icon: Layers3,
		title: "Multiple Categories",
		description:
			"Explore fashion, electronics, beauty, home essentials, and more in one convenient destination.",
	},
	{
		icon: Wallet,
		title: "Value-Focused Shopping",
		description:
			"Discover products across different price ranges and find options that suit your budget.",
	},
	{
		icon: BadgeCheck,
		title: "Product Variety",
		description:
			"Browse a diverse selection of everyday products for your lifestyle and personal needs.",
	},
	{
		icon: Search,
		title: "Easy Product Discovery",
		description:
			"Find what you need with an organized shopping experience and easy-to-explore categories.",
	},
	{
		icon: Truck,
		title: "Convenient Ordering",
		description:
			"Explore products, choose your favorites, and place your orders online with ease.",
	},
	{
		icon: Headphones,
		title: "Customer Support",
		description:
			"Get assistance with your questions and shopping needs whenever you need help.",
	},
];

const categories = ["Fashion", "Electronics", "Beauty", "Home & Living"];

export default function AboutSection() {
	return (
		<section className="relative overflow-hidden bg-[#F8F3EA] py-20 sm:py-24 lg:py-28">
			{/* Background Decoration */}
			<div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#C6621F]/5 blur-3xl" />
			<div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#D9C5AC]/30 blur-3xl" />

			<div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
				{/* Section Header */}
				<div className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-2 lg:items-end">
					<div>
						<div className="inline-flex items-center gap-2 rounded-full border border-[#D9C5AC] bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C6621F]">
							<Sparkles size={15} />
							Discover Demo Mart
						</div>

						<h2 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#2D1810] sm:text-5xl lg:text-6xl">
							Everything You Need.
							<span className="mt-2 block text-[#C6621F]">
								All in One Place.
							</span>
						</h2>
					</div>

					<div className="lg:justify-self-end lg:pb-2">
						<p className="max-w-xl text-sm leading-8 text-[#765F50] sm:text-base">
							Welcome to Demo Mart, your everyday shopping
							destination. Explore multiple categories, discover
							products you love, and enjoy a convenient way to
							shop for the things that matter to you.
						</p>

						<div className="mt-5 flex items-center gap-2 text-sm font-bold text-[#C6621F]">
							<Store size={17} />
							Your Everyday Shopping Mall
						</div>
					</div>
				</div>

				{/* Main Feature Layout */}
				<div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
					{/* Image and Visual Side */}
					<div className="relative mx-auto w-full max-w-xl lg:mx-0">
						<div className="relative overflow-hidden rounded-4xl bg-[#E5D6C5]">
							<img
								src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=85"
								alt="Modern retail shopping store"
								className="h-[360px] w-full object-cover sm:h-[480px] lg:h-[550px]"
								loading="lazy"
							/>

							<div className="absolute inset-0 bg-linear-to-t from-[#2D1810]/75 via-[#2D1810]/10 to-transparent" />

							<div className="absolute bottom-0 left-0 right-0 p-6 sm:p-9">
								<span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
									<ShoppingBag size={13} />
									One Shopping Destination
								</span>

								<h3 className="mt-4 max-w-sm text-3xl font-bold leading-tight text-white sm:text-4xl">
									More Choices.
									<br />
									More Possibilities.
								</h3>

								<p className="mt-3 max-w-sm text-sm leading-6 text-white/80">
									From everyday essentials to your favorite
									find, explore it all at Demo Mart.
								</p>
							</div>
						</div>

						{/* Floating Category Card */}
						<div className="absolute -right-3 top-7 max-w-47.5 rounded-2xl border border-[#E5D6C5] bg-white p-4 shadow-xl sm:-right-6 sm:max-w-52.5 sm:p-5">
							<div className="flex items-center gap-2">
								<div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8F3EA] text-[#C6621F]">
									<Layers3 size={19} />
								</div>

								<div>
									<p className="text-xs font-bold text-[#2D1810]">
										Explore Categories
									</p>
									<p className="text-[10px] text-[#967A65]">
										Find your favorites
									</p>
								</div>
							</div>

							<div className="mt-4 flex flex-wrap gap-1.5">
								{categories.map((category) => (
									<span
										key={category}
										className="rounded-full bg-[#F8F3EA] px-2.5 py-1.5 text-[10px] font-semibold text-[#765F50]"
									>
										{category}
									</span>
								))}
							</div>
						</div>

						{/* Bottom Floating Card */}
						<div className="absolute -bottom-15 left-4 z-10 flex items-center gap-3 rounded-2xl border border-white/40 bg-white/30 p-4 shadow-xl backdrop-blur-md sm:left-8 sm:p-5">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C6621F] text-white">
								<ShoppingBag size={24} />
							</div>

							<div>
								<p className="text-sm font-bold text-[#2D1810]">
									Shop Your Way
								</p>
								<p className="mt-1 text-xs text-[#967A65]">
									Everything under one roof.
								</p>
							</div>
						</div>
					</div>

					{/* Content Side */}
					<div className="pt-7 lg:pt-0">
						<span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#C6621F]">
							Why Shop With Us?
						</span>

						<h3 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-[#2D1810] sm:text-4xl">
							A Simpler Way to Shop for
							<span className="text-[#C6621F]">
								{" "}
								Everyday Needs.
							</span>
						</h3>

						<p className="mt-5 max-w-xl text-sm leading-8 text-[#765F50] sm:text-base">
							Shopping should be simple, convenient, and
							enjoyable. That is why Demo Mart brings different
							product categories together, helping you discover
							more and shop with confidence.
						</p>

						{/* Benefits */}
						<div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2">
							{benefits.map((benefit, index) => {
								const Icon = benefit.icon;

								return (
									<div
										key={benefit.title}
										className="group flex items-start gap-3.5"
									>
										<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5D6C5] bg-white text-[#C6621F] transition-all duration-300 group-hover:border-[#C6621F] group-hover:bg-[#C6621F] group-hover:text-white">
											<Icon size={20} strokeWidth={1.8} />
										</div>

										<div>
											<h4 className="text-sm font-bold text-[#2D1810] transition-colors group-hover:text-[#C6621F]">
												{benefit.title}
											</h4>

											<p className="mt-1.5 text-xs leading-6 text-[#765F50]">
												{benefit.description}
											</p>
										</div>
									</div>
								);
							})}
						</div>

						{/* CTA */}
						<div className="mt-10 flex flex-wrap items-center gap-5">
							<Link
								href="/shop"
								className="group inline-flex items-center gap-3 rounded-xl bg-[#2D1810] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#2D1810]/10 transition-all duration-300 hover:bg-[#C6621F] hover:shadow-[#C6621F]/20 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#C6621F]"
							>
								Explore Demo Mart
								<ArrowUpRight
									size={18}
									className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
								/>
							</Link>

							<Link
								href="/categories"
								className="inline-flex items-center gap-2 text-sm font-bold text-[#765F50] transition-colors hover:text-[#C6621F]"
							>
								Browse Categories
								<ArrowRight size={16} />
							</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
