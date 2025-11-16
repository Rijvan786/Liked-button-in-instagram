let Frame=document.querySelector('.Frame')

let dil=document.querySelector('i')


let flag=0;

Frame.addEventListener('dblclick',()=>{
    if(flag==0){
          dil.style.transform='scale(1)'
          dil.style.color='red'

      setTimeout(() => {
         dil.style.opacity=0;
      }, 1000);
           setTimeout(() => {
         dil.style.transform='scale(0)'
      }, 3000);
    flag=1
    }
    else{
                  dil.style.transform='scale(1)'
      dil.style.color='white'

      setTimeout(() => {
         dil.style.opacity=0;
      }, 1000);
           setTimeout(() => {
         dil.style.transform='scale(0)'
      }, 3000);
    flag=1;
    }

    })