export const Logo = ({ className, uniColor }: { className?: string; uniColor?: boolean }) => {
    return (
        <h1 className={className ? className : 'text-2xl font-bold' + (uniColor ? ' text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500' : '')}>
            ANALITICA APP
        </h1>
    )
}


