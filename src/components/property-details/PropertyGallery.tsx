import type { Hotel } from "@/types/hotels"
import { Heart, MapPin, Star } from "lucide-react"
import { useState } from "react"

interface PropertyProps {
    hotel: Hotel
}

export default function PropertyGallery({ hotel }: PropertyProps) {
    const [activeImg, setActiveImg] = useState(0)
    return (
        <section className="relative pb-10">
            <div className="container mx-auto  pt-6">
                <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr] gap-2 md:h-[72vh] md:min-h-[500px] rounded-3xl overflow-hidden">
                    <div className="relative h-[60vh] min-h-[380px] md:h-full overflow-hidden rounded-2xl">
                        <img src={hotel.gallery[activeImg]} alt={hotel.name} className="w-full h-full object-cover" />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6">
                            <div className="flex gap-2 flex-wrap mb-3">
                                {hotel.tags.map((tag, i) => (
                                    <span key={i} className="bg-gold px-2 py-1 text-[10px] text-charcoal font-bold rounded-full">{tag}</span>
                                ))}
                            </div>
                            <h1 className="text-white text-2xl md:text-4xl font-bold mb-3 md:mb-5 drop-shadow-lg">{hotel.name}</h1>
                            <div className="flex items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-white/90 flex-wrap">
                                <span className="flex items-center gap-1.5 min-w-0">
                                    <MapPin className="w-4 h-4 text-gold" />
                                    {hotel.address}
                                </span>
                                <span className="flex items-center gap-1.5 text-gold">
                                    <Star className="w-4 h-4 fill-current shrink-0" />
                                    {hotel.rating}
                                    <span className="text-white/70">
                                        ( {hotel.reviewCount} تقييم )
                                    </span>
                                </span>
                            </div>
                        </div>
                        <button className="absolute top-4 left-4 z-20 px-3 py-2 rounded-full flex items-center gap-2 font-semibold text-xs sm:text-sm backdrop-blur-md bg-black/50 hover:bg-black/70 text-white border border-white/30 shadow-lg cursor-pointer transition">
                            <Heart className="w-5 h-5" />
                            <span>إضافة للمفضلة</span>
                        </button>

                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        {hotel.gallery.slice(0, 4).map((g, i) => (
                            <button className="rounded-2xl overflow-hidden cursor-pointer" onClick={() => setActiveImg(i)}>
                                <img src={g} alt={hotel.name} className={`w-full h-full object-cover transition-opacity ${i === activeImg ? "opacity-100" : "opacity-80 hover:opacity-100"}`} />
                            </button>
                        ))}
                    </div>

                </div>

            </div>

        </section>
    )
}
