function formSubmit(e){
    e.preventDefault();
    alert("Form submitted successfully");

}

export default function Form(){
    return (
        <div>
            <form onSubmit={formSubmit}>
                <input type="text" placeholder="Enter Name" />
                <button>Submit</button>
            </form>
        </div>
    )
}