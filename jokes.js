const generateBtn = document.getElementById('generate-btn');
const display = document.getElementById('display');
const jokesImageElement = document.getElementById('jokes-image');
const apiUrl= 'https://official-joke-api.appspot.com/random_joke'



//function to fetch a random dog image from the api url
const getImage =() => {
    fetch(apiUrl).then(res => res.json()).then(data =>{
           jokesImageElement.src = data.message;
        }
    )
} 