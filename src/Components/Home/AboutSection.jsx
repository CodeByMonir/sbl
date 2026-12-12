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
		<section className="relative overflow-hidden bg-[#F8F3EA] py-16 sm:py-20 lg:py-28">
			{/* Background Decoration */}
			<div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#C6621F]/5 blur-3xl" />
			<div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#D9C5AC]/30 blur-3xl" />

			<div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
				{/* Section Header */}
				<div className="mb-12 grid gap-5 sm:mb-16 lg:mb-20 lg:grid-cols-2 lg:items-end">
					<div>
						<div className="inline-flex items-center gap-2 rounded-full border border-[#D9C5AC] bg-white/70 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#C6621F] sm:px-4 sm:text-xs sm:tracking-[0.16em]">
							<Sparkles size={14} />
							Discover Demo Mart
						</div>

						<h2 className="mt-5 max-w-2xl text-3xl font-extrabold leading-[1.15] tracking-tight text-[#2D1810] min-[400px]:text-4xl sm:mt-6 sm:text-5xl lg:text-6xl">
							Everything You Need.
							<span className="mt-1 block text-[#C6621F] sm:mt-2">
								All in One Place.
							</span>
						</h2>
					</div>

					<div className="lg:justify-self-end lg:pb-2">
						<p className="max-w-xl text-sm leading-7 text-[#765F50] sm:text-base sm:leading-8">
							Welcome to Demo Mart, your everyday shopping
							destination. Explore multiple categories, discover
							products you love, and enjoy a convenient way to
							shop for the things that matter to you.
						</p>

						<div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#C6621F] sm:mt-5 sm:text-sm">
							<Store size={17} />
							Your Everyday Shopping Mall
						</div>
					</div>
				</div>

				{/* Main Feature Layout */}
				<div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16 xl:gap-20">
					{/* Image and Visual Side */}
					<div className="relative mx-auto w-full max-w-xl lg:mx-0">
						<div className="relative overflow-hidden rounded-3xl bg-[#E5D6C5] sm:rounded-4xl">
							<img
								src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=85"
								alt="Modern retail shopping store"
								className="h-[340px] w-full object-cover min-[400px]:h-[390px] sm:h-[480px] lg:h-[550px]"
								loading="lazy"
							/>

							<div className="absolute inset-0 bg-linear-to-t from-[#2D1810]/75 via-[#2D1810]/10 to-transparent" />

							<div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 lg:p-9">
								<span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md sm:text-[10px] sm:tracking-[0.16em]">
									<ShoppingBag size={13} />
									One Shopping Destination
								</span>

								<h3 className="mt-3 max-w-sm text-2xl font-bold leading-tight text-white min-[400px]:text-3xl sm:mt-4 sm:text-4xl">
									More Choices.
									<br />
									More Possibilities.
								</h3>

								<p className="mt-2 max-w-sm text-xs leading-6 text-white/80 sm:mt-3 sm:text-sm">
									From everyday essentials to your favorite
									find, explore it all at Demo Mart.
								</p>
							</div>
						</div>

						{/* Floating Category Card */}
						<div className="absolute -right-1 top-3 z-10 w-[165px] rounded-xl border border-white/60 bg-white/90 p-3 shadow-xl backdrop-blur-md min-[400px]:-right-2 min-[400px]:w-[185px] sm:-right-5 sm:top-7 sm:w-[210px] sm:rounded-2xl sm:p-5">
							<div className="flex items-center gap-2">
								<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F8F3EA] text-[#C6621F] sm:h-9 sm:w-9 sm:rounded-xl">
									<Layers3 size={17} />
								</div>

								<div className="min-w-0">
									<p className="text-[10px] font-bold text-[#2D1810] sm:text-xs">
										Explore Categories
									</p>
									<p className="text-[9px] text-[#967A65] sm:text-[10px]">
										Find your favorites
									</p>
								</div>
							</div>

							<div className="mt-3 flex flex-wrap gap-1 sm:mt-4 sm:gap-1.5">
								{categories.map((category) => (
									<span
										key={category}
										className="rounded-full bg-[#F8F3EA] px-2 py-1 text-[9px] font-semibold text-[#765F50] sm:px-2.5 sm:py-1.5 sm:text-[10px]"
									>
										{category}
									</span>
								))}
							</div>
						</div>

						{/* Bottom Floating Card */}
						<div className="absolute -bottom-5 left-3 z-10 flex items-center gap-2.5 rounded-xl border border-white/50 bg-white/30 p-3 shadow-xl backdrop-blur-md min-[400px]:left-4 sm:-bottom-6 sm:left-8 sm:gap-3 sm:rounded-2xl sm:p-5">
							<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#C6621F] text-white sm:h-12 sm:w-12 sm:rounded-xl">
								<ShoppingBag size={21} />
							</div>

							<div>
								<p className="text-xs font-bold text-[#2D1810] sm:text-sm">
									Shop Your Way
								</p>
								<p className="mt-1 text-[10px] text-[#765F50] sm:text-xs">
									Everything under one roof.
								</p>
							</div>
						</div>
					</div>

					{/* Content Side */}
					<div className="pt-2 sm:pt-4 lg:pt-0">
						<span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#C6621F] sm:text-xs sm:tracking-[0.2em]">
							Why Shop With Us?
						</span>

						<h3 className="mt-3 max-w-xl text-2xl font-extrabold leading-tight tracking-tight text-[#2D1810] min-[400px]:text-3xl sm:mt-4 sm:text-4xl">
							A Simpler Way to Shop for
							<span className="text-[#C6621F]">
								{" "}
								Everyday Needs.
							</span>
						</h3>

						<p className="mt-4 max-w-xl text-sm leading-7 text-[#765F50] sm:mt-5 sm:text-base sm:leading-8">
							Shopping should be simple, convenient, and
							enjoyable. That is why Demo Mart brings different
							product categories together, helping you discover
							more and shop with confidence.
						</p>

						{/* Benefits */}
						<div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-6 min-[480px]:grid-cols-2 sm:mt-9 sm:gap-y-7">
							{benefits.map((benefit) => {
								const Icon = benefit.icon;

								return (
									<div
										key={benefit.title}
										className="group flex items-start gap-3"
									>
										<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5D6C5] bg-white text-[#C6621F] transition-all duration-300 group-hover:border-[#C6621F] group-hover:bg-[#C6621F] group-hover:text-white sm:h-11 sm:w-11">
											<Icon size={19} strokeWidth={1.8} />
										</div>

										<div className="min-w-0">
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
						<div className="mt-8 flex flex-col items-start gap-4 min-[400px]:flex-row min-[400px]:items-center min-[400px]:gap-5 sm:mt-10">
							<Link
								href="/shop"
								className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#2D1810] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#2D1810]/10 transition-all duration-300 hover:bg-[#C6621F] hover:shadow-[#C6621F]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6621F] min-[400px]:w-auto sm:px-6 sm:py-4"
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
