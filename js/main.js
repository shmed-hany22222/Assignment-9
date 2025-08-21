var quotes = [
      {text:'"The best revenge is massive success."',author:'--Frank Sinatra'},
      {text:`"It's not what happens to you, but how you react to it that matters."`,author:"--Epictetus"},
      {text:`"You miss 100% of the shots you don't take."`,author:"--Wayne Gretzy"},
      {text:'"Resentment is like drinking poison and waiting for your enemies to die."',author:"--Nelson Mandela"},
      {text:'"Do not take life too seriously. You will not get out alive."',author:"--Elbert Hubbard"},
    ];



function newQuote(){
    var randomIndex=Math.floor(Math.random()* quotes.length);
    var chosen=quotes[randomIndex];
    document.getElementById("quote").innerHTML=chosen.text + '<span class="bn">'+ chosen.author+'</span>' ;

}

