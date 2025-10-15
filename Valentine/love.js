let accept=document.querySelector('#accept');
let reject=document.getElementById('reject');


let div = document.querySelector('.table');



let content = document.querySelector('.text-area');
accept.addEventListener('click', ()=>
{
    content.innerText = "Yay!! love you babe";

    this.kiss();

    accept.style.display = 'none';
    reject.style.display = 'none';

});
reject.addEventListener('click', ()=>
{
    content.innerText = "will you be my valentine ?";

    reject.innerText = 'Mudiyadhu poda';

    accept.innerText= 'Yes sollu di Venna';

    reject.addEventListener('click',()=>{
        content.innerText ="Idha vitta enaku vera vali therla ";

        reject.style.display = 'none';

        accept.innerText = 'Yes tha unnaku last option';

        accept.style.width='1000px' 

        content.style.fontSize='35px'   
        
        accept.addEventListener('click', ()=>
        {
            content.innerText = 'Finally she said yess yeahhh!!';

            this.kiss();

            div.style.overflow = 'hidden';
        })

    })

});

function kiss ()
{
    let image = 'https://imgs.search.brave.com/6EDhj3tieiRtwRjTK1bGKIasgY4yc3OQsdfkAkuNZoU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YW5pbWF0ZWRpbWFn/ZXMub3JnL2RhdGEv/bWVkaWEvMzczL2Fu/aW1hdGVkLWhlYXJ0/LWltYWdlLTAwMTcu/Z2lm.gif';

            let img = document.createElement('img');

            img.src = image

            div.appendChild(img);

            img.style.height = '300px';

            img.style.width = '500px'; 

            div.style.background = `url(${img})`;

            div.style.backgroundSize = 'cover';
}
