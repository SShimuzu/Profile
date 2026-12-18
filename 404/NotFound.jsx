import './NotFound.css'

export function NotFound() {
    return (
        <>
        <div className='nf'>
            <h1>404</h1>
            <p>What you're looking for doesn't exist.</p>
            <a href="/"><button>Go Back</button></a>
        </div>
        </>
    )
}