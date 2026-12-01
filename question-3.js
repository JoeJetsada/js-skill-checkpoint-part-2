let getUsers = () => {return fetch("https://jsonplaceholder.typicode.com/users")};

async function asynchronous(){
    try{const response = await getUsers();
        const data = await response.json();
        const result = [];
        data.filter((person)=>(person.name.length > 17)? result.push(person.name): "")
        console.log(result);
    }catch(error){
	    console.log("error");
	}
}
asynchronous();
