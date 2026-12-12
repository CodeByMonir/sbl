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
		<section className="relative overflow-hidden bg-[#F8F3EA] px-4 py-14 sm:px-8 sm:py-16 lg:px-16 lg:py-24">
			{/* Background Decoration */}
			<div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-[#E8D7C1] opacity-40 blur-3xl sm:h-96 sm:w-96" />
			<div className="pointer-events-none absolute -bottom-40 -left-32 h-72 w-72 rounded-full bg-[#E8D7C1] opacity-30 blur-3xl sm:h-96 sm:w-96" />

			<div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-10">
				{/* Left Content */}
				<div className="z-10 min-w-0 max-w-2xl">
					<div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D9C5AC] bg-white/80 px-3.5 py-2 sm:mb-6 sm:px-4">
						<Sparkles
							size={14}
							className="shrink-0 text-[#C6621F]"
						/>
						<span className="text-[10px] font-semibold tracking-wider text-[#79543C] sm:text-xs">
							WELCOME TO DEMO MART
						</span>
					</div>

					<h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#2D1810] min-[400px]:text-4xl sm:text-5xl lg:text-6xl">
						Everything You Need.
						<span className="mt-2 block text-[#C6621F]">
							All in One Place.
						</span>
					</h1>

					<p className="mt-5 max-w-lg text-sm leading-7 text-[#765F50] sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
						From fashion and electronics to beauty, home essentials,
						and more. Discover a world of products with a convenient
						shopping experience.
					</p>

					{/* Search Form */}
					<form
						action="/search"
						method="GET"
						className="mt-7 flex w-full max-w-xl flex-col gap-2 rounded-xl border border-[#E5D6C5] bg-white p-2 shadow-sm sm:mt-8 sm:flex-row sm:items-center"
					>
						<div className="flex min-w-0 flex-1 items-center gap-3 px-2 sm:px-3">
							<Search
								size={20}
								className="shrink-0 text-[#967A65]"
							/>

							<input
								type="search"
								name="q"
								placeholder="Search products, brands, categories..."
								aria-label="Search products, brands and categories"
								className="h-11 w-full min-w-0 bg-transparent text-sm text-[#2D1810] outline-none placeholder:text-xs placeholder:text-[#967A65] sm:placeholder:text-sm"
							/>
						</div>

						<button
							type="submit"
							className="w-full rounded-lg bg-[#C6621F] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#A94D16] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6621F] active:scale-[0.98] sm:w-auto sm:px-7"
						>
							Search Products
						</button>
					</form>

					{/* CTA Buttons */}
					<div className="mt-6 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap min-[400px]:items-center sm:mt-7 sm:gap-4">
						<Link
							href="/shop"
							className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2D1810] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#493025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D1810] min-[400px]:w-auto sm:px-7"
						>
							Shop Now
							<ArrowRight size={17} />
						</Link>

						<Link
							href="/categories"
							className="inline-flex w-full items-center justify-center rounded-lg border border-[#CBB49D] px-6 py-3.5 text-sm font-semibold text-[#2D1810] transition-colors hover:bg-[#EFE3D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6621F] min-[400px]:w-auto sm:px-7"
						>
							Explore Categories
						</Link>
					</div>

					{/* Trust Indicators */}
					<div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#E5D6C5] pt-5 sm:mt-10 sm:gap-7 sm:pt-6">
						<div>
							<p className="text-lg font-bold text-[#2D1810] sm:text-xl">
								Multiple
							</p>
							<p className="mt-1 text-[10px] leading-5 text-[#765F50] sm:text-xs">
								Product Categories
							</p>
						</div>

						<div>
							<p className="text-lg font-bold text-[#2D1810] sm:text-xl">
								One
							</p>
							<p className="mt-1 text-[10px] leading-5 text-[#765F50] sm:text-xs">
								Shopping Destination
							</p>
						</div>

						<div>
							<p className="text-lg font-bold text-[#2D1810] sm:text-xl">
								Easy
							</p>
							<p className="mt-1 text-[10px] leading-5 text-[#765F50] sm:text-xs">
								Online Shopping
							</p>
						</div>
					</div>
				</div>

				{/* Right Visual */}
				<div className="relative mx-auto w-full max-w-xl pb-12 pt-4 sm:pb-16 sm:pt-8 lg:py-8">
					{/* Decorative Background */}
					<div className="absolute left-1/2 top-1/2 aspect-square w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8D7C1]" />

					{/* Category Cards */}
					<div className="relative grid w-full grid-cols-2 gap-3 sm:gap-5">
						{featuredCategories.map((category, index) => (
							<Link
								href="/categories"
								key={category.name}
								className={`group relative flex min-h-[145px] flex-col justify-between overflow-hidden rounded-xl p-3.5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl min-[400px]:min-h-[160px] min-[400px]:p-4 sm:min-h-48 sm:rounded-2xl sm:p-7 ${
									index === 1 || index === 3
										? "translate-y-4 sm:translate-y-5"
										: ""
								}`}
								style={{
									backgroundColor: category.color,
								}}
							>
								<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12 sm:rounded-xl">
									<category.icon
										size={22}
										strokeWidth={1.8}
									/>
								</div>

								<div className="mt-5">
									<h3 className="text-sm font-bold text-white min-[400px]:text-base sm:text-xl">
										{category.name}
									</h3>

									<p className="mt-1 text-[10px] leading-5 text-white/85 min-[400px]:text-xs sm:text-sm">
										{category.description}
									</p>
								</div>

								<ArrowRight
									size={17}
									className="absolute right-3 top-3 text-white/80 transition-transform duration-300 group-hover:translate-x-1 sm:right-5 sm:top-5 sm:size-[18px]"
								/>
							</Link>
						))}
					</div>

					{/* Floating Label */}
					<div className="absolute -bottom-5 right-0 z-10 max-w-[245px] rounded-xl border border-white/50 bg-white/30 p-3 shadow-lg backdrop-blur-md min-[400px]:right-1 min-[400px]:max-w-[300px] sm:-bottom-15 sm:right-2 sm:rounded-2xl sm:p-4">
						<div className="flex items-center gap-2.5 sm:gap-3">
							<div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C6621F]/10 text-[#C6621F] sm:h-10 sm:w-10">
								<ShoppingBag size={20} />
							</div>

							<div className="min-w-0">
								<p className="text-[10px] font-medium text-[#765F50] sm:text-xs">
									Your shopping destination
								</p>

								<p className="mt-1 text-xs font-bold leading-5 text-[#2D1810] sm:text-sm">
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
