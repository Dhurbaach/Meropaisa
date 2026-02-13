export default function Home(){


    const handleClick = () => {
        window.location.href = "/login";
    }
    return (
        <div className="Home">
            <h1 className="text-3xl font-bold ">Welcome to the Homepage</h1>
            <button className="bg-blue-500 text-white px-4 py-2 rounded mt-4" onClick={handleClick}>Go to Login</button>
        </div>
    )
}