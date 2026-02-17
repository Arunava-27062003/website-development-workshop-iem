function handleChange(){
    const heading = document.querySelector('h1');
   if(heading.style.color === 'red'){
    heading.style.color = 'blue';
   }  else{
    heading.style.color = 'red';
   }
}