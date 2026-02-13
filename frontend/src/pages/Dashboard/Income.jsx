export default function Income(){
    return (
        <div className="Income">
            <h1 className="text-3xl font-bold ">Welcome to the Income Page</h1>
            <button className="bg-blue-500 text-white px-4 py-2 rounded mt-4" onClick={() => window.location.href = "/"}>Go to Homepage</button>
        </div>
    )
}