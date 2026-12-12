import Link from "next/link";
import {
	Search,
	ShoppingBag,
	ArrowRight,
	Sparkles,
	Shirt,
	Smartphone,
	Sparkle,
	House,
} from "lucide-react";


const featuredCategories = [
	{
		name: "Fashion",
		description: "Style for everyone",
		icon: Shirt,
		color: "#D9A46C",
	},
	{
		name: "Electronics",
		description: "Smart everyday tech",
		icon: Smartphone,
		color: "#49665A",
	},
	{
		name: "Beauty",
		description: "Care & confidence",
		icon: Sparkle,
		color: "#B95D36",
	},
	{
		name: "Home & Living",
		description: "Make life comfortable",
		icon: House,
		color: "#A68A70",
	},
];


export default function Hero() {
	return (
		<section className="relative overflow-hidden bg-[#F8F3EA] px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
			{/* Background decoration */}
			<div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#E8D7C1] opacity-40 blur-3xl" />
			<div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#E8D7C1] opacity-30 blur-3xl" />

			<div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-10">
				{/* Left content */}
				<div className="z-10 max-w-2xl">
					<div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D9C5AC] bg-white px-4 py-2">
						<Sparkles size={15} className="text-[#C6621F]" />
						<span className="text-xs font-semibold tracking-wider text-[#79543C]">
							WELCOME TO DEMO MART
						</span>
					</div>

					<h1 className="text-4xl font-bold leading-tight tracking-tight text-[#2D1810] sm:text-5xl lg:text-6xl">
						Everything You Need.
						<span className="mt-2 block text-[#C6621F]">
							All in One Place.
						</span>
					</h1>

					<p className="mt-6 max-w-lg text-base leading-8 text-[#765F50] sm:text-lg">
						From fashion and electronics to beauty, home essentials,
						and more. Discover a world of products with a convenient
						shopping experience.
					</p>

					{/* Search form */}
					<form
						action="/search"
						method="GET"
						className="mt-8 flex max-w-xl flex-col gap-3 rounded-xl border border-[#E5D6C5] bg-white p-2 shadow-sm sm:flex-row sm:items-center"
					>
						<div className="flex min-w-0 flex-1 items-center gap-3 px-3">
							<Search
								size={21}
								className="shrink-0 text-[#967A65]"
							/>

							<input
								type="search"
								name="q"
								placeholder="Search products, brands, categories..."
								aria-label="Search products, brands and categories"
								className="h-11 w-full min-w-0 bg-transparent text-sm text-[#2D1810] outline-none placeholder:text-[#967A65]"
							/>
						</div>

						<button
							type="submit"
							className="rounded-lg bg-[#C6621F] px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#A94D16] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6621F] active:scale-[0.98]"
						>
							Search Products
						</button>
					</form>

					{/* CTA buttons */}
					<div className="mt-7 flex flex-wrap items-center gap-4">
						<Link
							href="/shop"
							className="inline-flex items-center gap-2 rounded-lg bg-[#2D1810] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#493025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D1810]"
						>
							Shop Now
							<ArrowRight size={17} />
						</Link>

						<Link
							href="/categories"
							className="rounded-lg border border-[#CBB49D] px-7 py-3.5 text-sm font-semibold text-[#2D1810] transition-colors hover:bg-[#EFE3D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6621F]"
						>
							Explore Categories
						</Link>
					</div>

					{/* Trust indicators */}
					<div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#E5D6C5] pt-6">
						<div>
							<p className="text-xl font-bold text-[#2D1810]">
								Multiple
							</p>
							<p className="mt-1 text-xs text-[#765F50]">
								Product Categories
							</p>
						</div>

						<div>
							<p className="text-xl font-bold text-[#2D1810]">
								One
							</p>
							<p className="mt-1 text-xs text-[#765F50]">
								Shopping Destination
							</p>
						</div>

						<div>
							<p className="text-xl font-bold text-[#2D1810]">
								Easy
							</p>
							<p className="mt-1 text-xs text-[#765F50]">
								Online Shopping
							</p>
						</div>
					</div>
				</div>

				{/* Right visual */}
				<div className="relative mx-auto flex w-full max-w-xl items-center justify-center py-8 lg:py-0">
					{/* Decorative background */}
					<div className="absolute h-72 w-72 rounded-full bg-[#E8D7C1] sm:h-96 sm:w-96" />

					<div className="relative grid w-full grid-cols-2 gap-3 sm:gap-5">
						{featuredCategories.map((category, index) => (
							<Link
								href="/categories"
								key={category.name}
								className={`group relative flex min-h-40 flex-col justify-between overflow-hidden rounded-2xl p-5 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:min-h-48 sm:p-7 ${
									index === 1 || index === 3
										? "translate-y-5"
										: ""
								}`}
								style={{
									backgroundColor: category.color,
								}}
							>
								<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
									<category.icon
										size={25}
										strokeWidth={1.8}
									/>
								</div>

								<div>
									<h3 className="text-lg font-bold text-white sm:text-xl">
										{category.name}
									</h3>
									<p className="mt-1 text-xs text-white/85 sm:text-sm">
										{category.description}
									</p>
								</div>

								<ArrowRight
									size={18}
									className="absolute right-5 top-5 text-white/80 transition-transform duration-300 group-hover:translate-x-1"
								/>
							</Link>
						))}
					</div>

					{/* Floating label */}
					<div className="absolute -bottom-20 right-0 rounded-xl border border-[#E5D6C5] bg-transparent p-4 shadow-lg sm:right-2">
						<div className="flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C6621F]/10 text-[#C6621F]">
								<ShoppingBag size={21} />
							</div>
							<div>
								<p className="text-xs font-medium text-[#967A65]">
									Your shopping destination
								</p>
								<p className="mt-1 text-sm font-bold text-[#2D1810]">
									We have the category you want.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
