import Link from "next/link";

const featuredBooks = [
	{
		title: "The Art of Reading",
		author: "James Clear",
		category: "Personal Growth",
		color: "#D9A46C",
		textColor: "#402719",
	},
	{
		title: "A Thousand Stories",
		author: "Classic Collection",
		category: "Literature",
		color: "#49665A",
		textColor: "#FFFFFF",
	},
	{
		title: "Beyond The Pages",
		author: "Oliver Smith",
		category: "Fiction",
		color: "#B95D36",
		textColor: "#FFFFFF",
	},
];

export default function Hero() {
	return (
		<section className="relative overflow-hidden bg-[#F8F3EA] px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
			{/* Background decoration */}
			<div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#E8D7C1] opacity-40 blur-3xl" />

			<div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-10">
				{/* Left content */}
				<div className="z-10 max-w-2xl">
					<div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D9C5AC] bg-[#FFFFFF] px-4 py-2">
						<span className="h-2 w-2 rounded-full bg-[#C6621F]" />
						<span className="text-xs font-semibold tracking-wider text-[#79543C]">
							YOUR NEXT CHAPTER STARTS HERE
						</span>
					</div>

					<h1 className="text-4xl font-bold leading-tight tracking-tight text-[#2D1810] sm:text-5xl lg:text-6xl">
						Discover Stories.
						<span className="mt-2 block text-[#C6621F]">
							Explore New Worlds.
						</span>
					</h1>

					<p className="mt-6 max-w-lg text-base leading-8 text-[#765F50] sm:text-lg">
						Find your next favorite book from a world of inspiring
						stories, timeless classics, and knowledge waiting to be
						discovered.
					</p>

					{/* Search form */}
					<form
						action="/search"
						method="GET"
						className="mt-8 flex max-w-xl flex-col gap-3 rounded-xl border border-[#E5D6C5] bg-[#FFFFFF] p-2 shadow-sm sm:flex-row sm:items-center"
					>
						<div className="flex min-w-0 flex-1 items-center gap-3 px-3">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="21"
								height="21"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#967A65"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								aria-hidden="true"
							>
								<circle cx="11" cy="11" r="8" />
								<path d="m21 21-4.35-4.35" />
							</svg>

							<input
								type="search"
								name="q"
								placeholder="Search books, authors..."
								aria-label="Search books and authors"
								className="h-11 w-full min-w-0 bg-transparent text-sm text-[#2D1810] outline-none placeholder:text-[#967A65] focus-visible:ring-0"
							/>
						</div>

						<button
							type="submit"
							className="rounded-lg bg-[#C6621F] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#A94D16] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6621F] active:scale-[0.98]"
						>
							Search Books
						</button>
					</form>

					{/* CTA buttons */}
					<div className="mt-7 flex flex-wrap items-center gap-4">
						<Link
							href="/shop"
							className="rounded-lg bg-[#2D1810] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#493025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D1810]"
						>
							Explore Collection →
						</Link>

						<Link
							href="/categories"
							className="rounded-lg border border-[#CBB49D] px-7 py-3.5 text-sm font-semibold text-[#2D1810] transition-colors hover:bg-[#EFE3D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6621F]"
						>
							Browse Categories
						</Link>
					</div>

					{/* Trust indicators */}
					<div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#E5D6C5] pt-6">
						<div>
							<p className="text-xl font-bold text-[#2D1810]">
								1,000+
							</p>
							<p className="mt-1 text-xs text-[#765F50]">
								Books to explore
							</p>
						</div>

						<div>
							<p className="text-xl font-bold text-[#2D1810]">
								50+
							</p>
							<p className="mt-1 text-xs text-[#765F50]">
								Book categories
							</p>
						</div>

						<div>
							<p className="text-xl font-bold text-[#2D1810]">
								Easy
							</p>
							<p className="mt-1 text-xs text-[#765F50]">
								Online shopping
							</p>
						</div>
					</div>
				</div>

				{/* Right visual */}
				<div className="relative mx-auto flex w-full max-w-xl items-center justify-center py-8 lg:py-0">
					{/* Decorative background */}
					<div className="absolute h-72 w-72 rounded-full bg-[#E8D7C1] sm:h-96 sm:w-96" />

					<div className="relative flex items-center justify-center gap-2 sm:gap-4">
						{/* Book 1 */}
						<div className="mt-12 w-24 -rotate-12 sm:w-36">
							<div className="flex aspect-[3/4] flex-col justify-between rounded-sm border-l-4 border-[#A77C51] bg-[#D9A46C] p-3 shadow-xl sm:p-5">
								<span className="text-[9px] font-bold tracking-widest text-[#402719] sm:text-xs">
									THE ART OF
								</span>
								<span className="text-center text-sm font-bold leading-tight text-[#402719] sm:text-xl">
									Reading
								</span>
								<span className="text-center text-[8px] text-[#402719] sm:text-xs">
									A WORLD OF STORIES
								</span>
							</div>
						</div>

						{/* Book 2 */}
						<div className="z-10 w-28 -translate-y-5 sm:w-40">
							<div className="flex aspect-[3/4] flex-col justify-between rounded-sm border-l-4 border-[#30483D] bg-[#49665A] p-4 shadow-2xl sm:p-6">
								<span className="text-[9px] font-bold tracking-widest text-[#FFFFFF] sm:text-xs">
									THE CLASSICS
								</span>
								<span className="text-center text-lg font-bold leading-tight text-[#FFFFFF] sm:text-2xl">
									A Thousand Stories
								</span>
								<span className="text-center text-[8px] text-[#FFFFFF] sm:text-xs">
									TIMELESS LITERATURE
								</span>
							</div>
						</div>

						{/* Book 3 */}
						<div className="mt-14 w-24 rotate-12 sm:w-36">
							<div className="flex aspect-[3/4] flex-col justify-between rounded-sm border-l-4 border-[#934326] bg-[#B95D36] p-3 shadow-xl sm:p-5">
								<span className="text-[9px] font-bold tracking-widest text-[#FFFFFF] sm:text-xs">
									NEW ARRIVAL
								</span>
								<span className="text-center text-sm font-bold leading-tight text-[#FFFFFF] sm:text-xl">
									Beyond The Pages
								</span>
								<span className="text-center text-[8px] text-[#FFFFFF] sm:text-xs">
									DISCOVER MORE
								</span>
							</div>
						</div>
					</div>

					{/* Floating label */}
					<div className="absolute -bottom-2 right-0 rounded-xl border border-[#E5D6C5] bg-[#FFFFFF] p-4 shadow-lg sm:right-4">
						<p className="text-xs font-medium text-[#967A65]">
							A little inspiration
						</p>
						<p className="mt-1 text-sm font-bold text-[#2D1810]">
							One book at a time.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
