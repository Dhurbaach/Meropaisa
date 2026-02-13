export default function Expense(){
    return (
        <div className="Expense">
            <h1 className="text-3xl font-bold ">Welcome to the Expense Page</h1>
            <button className="bg-yellow-500 text-white px-4 py-2 rounded mt-4" onClick={() => window.location.href = "/"}>Go to Homepage</button>
        </div>
    )
}