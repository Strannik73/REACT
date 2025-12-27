import { FavBut } from './FavBut'

export function MovieCard({image, rating}) {
    return (
        <div className="relative w-[250px] rounded-2xl overflow-hidden
        bg-neutral-900 shadow-lg hover:scale-105 transition-transform
        will-change-transform duration-300">
            <img 
                src={image}
                alt="Movie Poster"
                className="w-full h-auto object-cover" 
            />
            <div className="absolute top-2 right-0.5 z-10 px-1 py-1">
                <FavBut />
            </div>            
            <div className="absolute bottom-0 left-0 w-full
            bg-gradient-to-t from-black/80 to-transparent p-2 text-sm
            text-white font-semibold">
                Рейтинг: {rating}
            </div>

        </div>
    )
}