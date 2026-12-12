import Link from "next/link";
import { BookOpen, Home, ShoppingBag, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
	return (
		<main className="bg-[#F8F3EA] flex items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
			<section className="w-full max-w-5xl mx-auto">
				<div className="bg-white border border-[#E5D6C5] rounded-3xl overflow-hidden shadow-sm">
					<div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 p-5 sm:p-8 md:p-12">
						{/* Top on mobile, Left on desktop: 404 Illustration */}
						<div className="w-full md:w-[42%] shrink-0 flex items-center justify-center">
							<div className="relative w-full max-w-[220px] sm:max-w-[250px] md:max-w-[280px] aspect-[4/5]">
								<div className="absolute inset-0 bg-[#EFE3D5] rounded-2xl rotate-[-6deg]" />

								<div className="absolute inset-0 bg-[#2D1810] rounded-2xl shadow-xl flex flex-col items-center justify-center p-3 sm:p-6">
									<BookOpen
										className="text-[#E8D7C1] mb-3 sm:mb-5"
										size={36}
										strokeWidth={1.3}
									/>

									<span className="text-4xl sm:text-6xl md:text-7xl font-black text-[#F8F3EA] tracking-tighter">
										404
									</span>

									<div className="w-10 sm:w-16 h-1 bg-[#C6621F] rounded-full my-3 sm:my-5" />

									<span className="text-[9px] sm:text-xs tracking-[0.2em] text-[#D9C5AC] font-semibold text-center">
										LOST CHAPTER
									</span>

									<div className="mt-5 sm:mt-8 flex gap-2">
										<div className="w-5 sm:w-8 h-1 bg-[#765F50] rounded-full" />
										<div className="w-5 sm:w-8 h-1 bg-[#765F50] rounded-full" />
										<div className="w-5 sm:w-8 h-1 bg-[#765F50] rounded-full" />
									</div>
								</div>
							</div>
						</div>

						{/* Below book on mobile, Right on desktop: Content */}
						<div className="flex-1 min-w-0 w-full flex flex-col justify-center">
							<span className="inline-flex items-center self-start gap-2 px-3 py-1.5 rounded-full bg-[#F8F3EA] text-[#A94D16] text-[10px] sm:text-xs font-bold tracking-wider mb-3 sm:mb-5">
								<Search size={12} />
								PAGE NOT FOUND
							</span>

							<h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D1810] leading-tight tracking-tight">
								Looks like this chapter is missing.
							</h1>

							<p className="mt-3 sm:mt-5 text-xs sm:text-sm md:text-base text-[#765F50] leading-relaxed">
								The page you are looking for may have been
								moved, removed, or never existed. But there are
								plenty of other stories waiting for you.
							</p>

							<div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 mt-5 sm:mt-8">
								<Link
									href="/"
									className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#C6621F] hover:bg-[#A94D16] text-white text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6621F] focus-visible:ring-offset-2"
								>
									<Home size={16} />
									Back to Home
								</Link>

								<Link
									href="/shop"
									className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#D9C5AC] text-[#2D1810] hover:bg-[#F8F3EA] text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6621F] focus-visible:ring-offset-2"
								>
									<ShoppingBag size={16} />
									Explore Books
								</Link>
							</div>

							<Link
								href="/"
								className="inline-flex items-center gap-2 mt-5 sm:mt-7 text-xs sm:text-sm text-[#967A65] hover:text-[#A94D16] transition-colors self-start"
							>
								<ArrowLeft size={14} />
								Return to the previous chapter
							</Link>
						</div>
					</div>

					<div className="border-t border-[#E5D6C5] px-5 sm:px-8 py-4 flex flex-row items-center justify-between gap-3">
						<p className="text-[10px] sm:text-xs text-[#967A65]">
							© {new Date().getFullYear()} SBL
						</p>

						<p className="text-[10px] sm:text-xs text-[#967A65] text-right">
							Every book has a story. Find yours.
						</p>
					</div>
				</div>
			</section>
		</main>
	);
}
